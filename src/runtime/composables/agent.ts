// UI SDK's agent bridge, re-exported so an app never needs `@ui-sdk/vue` as a dependency of its own:
// `createAgent` reads the page's components and calls their actions, `registerTools` hands them to the
// browser's agent through WebMCP, `agentTools` describes them to a model that runs on a server
export { agentTools, createAgent, registerTools } from '@ui-sdk/vue/agent'
export type { AgentAction, AgentChange, AgentComponent, AgentStep } from '@ui-sdk/vue/agent'
// `observe` hears every change to a component, from a person or an agent, `withSource` marks your own
export { elementOf, observe, withSource } from '@ui-sdk/vue/observe'
export type { ObservedChange } from '@ui-sdk/vue/observe'
// `createHistory` records those changes to undo them, or to preview an agent's suggestion
export { createHistory, describeEntry, stageChanges } from '@ui-sdk/vue/history'
export type { HistoryEntry, HistoryOptions, StagedChange } from '@ui-sdk/vue/history'
