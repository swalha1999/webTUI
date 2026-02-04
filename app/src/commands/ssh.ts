import type { CommandResult } from '../hooks/useCommands'

export type SshRequestCallback = (host: string, port: number, username: string, keyPath?: string) => void

let sshRequestCallback: SshRequestCallback | null = null

export function registerSshCallback(cb: SshRequestCallback) {
  sshRequestCallback = cb
}

export default function sshCommand(args: string[]): CommandResult {
  // Parse: ssh user@host [-p port] [-i keyPath]
  const target = args[0]
  if (!target || !target.includes('@')) {
    return {
      lines: [
        { text: 'Usage: ssh user@host [-p port] [-i keyPath]', color: 'var(--red)' },
        { text: 'Example: ssh root@192.168.1.1', color: 'var(--text-dim)' },
        { text: '         ssh root@host -i ~/.ssh/id_ed25519', color: 'var(--text-dim)' },
      ],
    }
  }

  const [username, host] = target.split('@')
  let port = 22
  let keyPath: string | undefined

  const pIdx = args.indexOf('-p')
  if (pIdx !== -1 && args[pIdx + 1]) {
    port = parseInt(args[pIdx + 1], 10)
    if (isNaN(port)) port = 22
  }

  const iIdx = args.indexOf('-i')
  if (iIdx !== -1 && args[iIdx + 1]) {
    keyPath = args[iIdx + 1]
  }

  return {
    lines: [
      { text: `Connecting to ${username}@${host}:${port}...`, color: 'var(--cyan)' },
    ],
    run(_update, done) {
      if (sshRequestCallback) {
        sshRequestCallback(host, port, username, keyPath)
      }

      // Store done so App can call it when SSH session ends
      if (typeof window !== 'undefined') {
        ;(window as any).__sshDone = done
      }

      return () => {
        // cleanup on cancel
        if (typeof window !== 'undefined') {
          delete (window as any).__sshDone
        }
      }
    },
  }
}
