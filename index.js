#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import inquirer from 'inquirer';
import chalk from 'chalk';
import open from 'open';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const reposPath = path.join(__dirname, 'repos.json');
const repos = JSON.parse(fs.readFileSync(reposPath, 'utf-8'));

console.log(chalk.bold.blue("\n🚀 Welcome to StarterRepo!"));
console.log(chalk.gray("The 'Anti-Course' for Vibe Coders & Solopreneurs."));
console.log(chalk.gray("Stop watching tutorials. Start building.\n"));

async function main() {
  const { goal } = await inquirer.prompt([
    {
      type: 'list',
      name: 'goal',
      message: 'What do you want to build today?',
      choices: [
        'AI Agents & Automation (Python)',
        'Web Apps & SaaS (JS/TS)',
        'Scraping & Data (Python)',
        'Creative & Low Code (Mixed)',
        'Exit'
      ]
    }
  ]);

  if (goal === 'Exit') {
    console.log(chalk.yellow("Keep shipping! 👋"));
    process.exit(0);
  }

  let filtered = [];
  if (goal.includes('AI Agents')) {
    filtered = repos.filter(r => r.category === 'AI Agents' || r.category === 'Automation');
  } else if (goal.includes('Web Apps')) {
    filtered = repos.filter(r => r.language === 'javascript' && (r.category === 'Web Apps' || r.category === 'AI Apps'));
  } else if (goal.includes('Scraping')) {
    filtered = repos.filter(r => r.name === 'ScrapeGraphAI' || r.name === 'FastAPI');
  } else {
    filtered = repos.filter(r => r.category === 'Low Code' || r.category === 'Creative');
  }

  const { selectedRepo } = await inquirer.prompt([
    {
      type: 'list',
      name: 'selectedRepo',
      message: 'Select a "Gold Standard" Repo:',
      choices: filtered.map(r => ({
        name: `${chalk.bold(r.name)} - ${chalk.gray(r.description)}`,
        value: r
      }))
    }
  ]);

  console.log(chalk.green(`\n🎯 You picked: ${selectedRepo.name}`));
  console.log(chalk.white(selectedRepo.description));
  console.log(chalk.italic.yellow(`\n💡 Vibe Check: ${selectedRepo.why_good}`));
  
  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'Ready?',
      choices: ['Open GitHub Repo', 'Go Back']
    }
  ]);

  if (action === 'Open GitHub Repo') {
    console.log(`Opening ${selectedRepo.url}...`);
    await open(selectedRepo.url);
  }
  
  main(); // Loop back
}

main();
