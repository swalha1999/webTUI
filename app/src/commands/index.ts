import type { CommandResult } from '../hooks/useCommands'
import help from './help'
import about from './about'
import skills from './skills'
import projects from './projects'
import experience from './experience'
import links from './links'
import email from './email'
import cv from './cv'
import repo from './repo'
import clear from './clear'
import sudo from './sudo'
import countdown from './countdown'
import figlet from './figlet'
import ssh from './ssh'

type CommandHandler = (args: string[]) => CommandResult

const commands: Record<string, CommandHandler> = {
  help,
  h: help,
  about,
  skills,
  projects,
  experience,
  links,
  email,
  cv,
  repo,
  clear,
  sudo,
  countdown,
  figlet,
  ssh,
}

export default commands
