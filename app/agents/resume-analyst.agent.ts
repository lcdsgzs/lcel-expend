import type { AgentDefinition } from '@licheng99/lcel-framework';

const agent: AgentDefinition = {
  name: 'resume-analyst',
  skills: [],
  tools: ['parse_resume'],
  model: 'qwen',
  promptFile: '../prompts/resume-studio-analyst.prompt.js',
};

export default agent;
