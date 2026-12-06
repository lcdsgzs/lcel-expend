import type { AgentDefinition } from '@licheng99/lcel-framework';

const agent: AgentDefinition = {
  name: 'profile-analyst',
  skills: ['read_resume_brief'],
  tools: ['retrieve'],
  model: 'qwen',
  promptFile: '../prompts/resume-studio-profile.prompt.js',
};

export default agent;
