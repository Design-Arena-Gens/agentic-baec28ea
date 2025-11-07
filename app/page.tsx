'use client'

import { useState } from 'react'
import styles from './page.module.css'

interface AgentCall {
  id: number
  depth: number
  task: string
  thought: string
  action: string
  result: string
  timestamp: string
}

export default function Home() {
  const [task, setTask] = useState('')
  const [maxDepth, setMaxDepth] = useState(3)
  const [isRunning, setIsRunning] = useState(false)
  const [agentCalls, setAgentCalls] = useState<AgentCall[]>([])

  const simulateAgentCall = async (
    currentTask: string,
    depth: number,
    callId: number
  ): Promise<void> => {
    if (depth > maxDepth) {
      return
    }

    await new Promise(resolve => setTimeout(resolve, 800))

    const thoughts = [
      'Analyzing task requirements...',
      'Breaking down into subtasks...',
      'Evaluating approach...',
      'Determining next steps...',
      'Processing information...',
    ]

    const actions = [
      'Decompose task',
      'Execute subtask',
      'Validate output',
      'Recurse deeper',
      'Synthesize results',
    ]

    const results = [
      'Task decomposed successfully',
      'Subtask completed',
      'Output validated',
      'Spawning sub-agent',
      'Results synthesized',
    ]

    const newCall: AgentCall = {
      id: callId,
      depth,
      task: currentTask,
      thought: thoughts[Math.floor(Math.random() * thoughts.length)],
      action: actions[Math.floor(Math.random() * actions.length)],
      result: results[Math.floor(Math.random() * results.length)],
      timestamp: new Date().toLocaleTimeString(),
    }

    setAgentCalls(prev => [...prev, newCall])

    // Recursively call itself
    if (depth < maxDepth && Math.random() > 0.3) {
      const subtasks = [
        'Analyze data structure',
        'Validate input parameters',
        'Execute computation',
        'Generate output format',
        'Optimize performance',
      ]
      const subtask = subtasks[Math.floor(Math.random() * subtasks.length)]
      await simulateAgentCall(subtask, depth + 1, callId + Math.random() * 1000)
    }
  }

  const startAgent = async () => {
    if (!task.trim()) return

    setIsRunning(true)
    setAgentCalls([])

    await simulateAgentCall(task, 0, 1)

    setIsRunning(false)
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Self-Calling AI Agent</h1>
        <p className={styles.subtitle}>
          Watch an AI agent recursively call itself to solve complex tasks
        </p>

        <div className={styles.controls}>
          <input
            type="text"
            className={styles.input}
            placeholder="Enter a task (e.g., 'Build a data pipeline')"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            disabled={isRunning}
          />

          <div className={styles.depthControl}>
            <label>Max Recursion Depth: {maxDepth}</label>
            <input
              type="range"
              min="1"
              max="5"
              value={maxDepth}
              onChange={(e) => setMaxDepth(Number(e.target.value))}
              disabled={isRunning}
            />
          </div>

          <button
            className={styles.button}
            onClick={startAgent}
            disabled={isRunning || !task.trim()}
          >
            {isRunning ? 'Agent Running...' : 'Start Agent'}
          </button>
        </div>

        <div className={styles.timeline}>
          {agentCalls.length === 0 && !isRunning && (
            <div className={styles.emptyState}>
              Enter a task and click "Start Agent" to begin
            </div>
          )}

          {agentCalls.map((call) => (
            <div
              key={call.id}
              className={styles.agentCall}
              style={{ marginLeft: `${call.depth * 30}px` }}
            >
              <div className={styles.callHeader}>
                <span className={styles.depth}>Depth {call.depth}</span>
                <span className={styles.timestamp}>{call.timestamp}</span>
              </div>
              <div className={styles.task}>📋 {call.task}</div>
              <div className={styles.thought}>💭 {call.thought}</div>
              <div className={styles.action}>⚡ {call.action}</div>
              <div className={styles.result}>✓ {call.result}</div>
            </div>
          ))}

          {isRunning && (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              Agent processing...
            </div>
          )}
        </div>

        {agentCalls.length > 0 && !isRunning && (
          <div className={styles.summary}>
            <h3>Execution Summary</h3>
            <p>Total agent calls: {agentCalls.length}</p>
            <p>Max depth reached: {Math.max(...agentCalls.map(c => c.depth))}</p>
          </div>
        )}
      </div>
    </main>
  )
}
