import type { AgentDefinition } from '@licheng99/lcel-framework';

const agent: AgentDefinition = {
  name: 'project-assistant',
  skills: ['project-query'],
  tools: ['service-invoke', 'list_directory', 'write_file', 'retrieve'],
  promptFile: '../prompts/project-assistant.prompt.js',
};

export default agent;
