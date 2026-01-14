import { useState, useCallback } from 'react'
import ReactFlow, {
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  Connection,
  addEdge,
  useNodesState,
  useEdgesState,
  NodeTypes,
  Handle,
  Position,
  ReactFlowProvider,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { Workflow, Play, Save, X, Plus, FileText, Search, PenTool, CheckCircle } from 'lucide-react'
import './WorkflowStudio.css'

// 开始节点组件
const StartNode = ({ data }: { data: any }) => {
  return (
    <div className="workflow-node start-node">
      <div className="node-header">
        <div className="node-header-left">
          <div className="node-status-indicator start-indicator"></div>
          <span className="node-title">开始</span>
        </div>
      </div>
      <div className="node-content">
        <div className="node-section">
          <div className="node-section-title">系统变量</div>
          <div className="node-input">
            <label>query <span className="required">必填</span> string</label>
            <input type="text" placeholder="输入查询" defaultValue={data.query || ''} />
          </div>
          <div className="node-input">
            <label>files array[file]</label>
            <input type="text" placeholder="输入文件" defaultValue={data.files || ''} />
          </div>
        </div>
      </div>
      <Handle type="source" position={Position.Right} id="output" />
    </div>
  )
}

// 智能体节点组件
const AgentNode = ({ data, selected }: { data: any; selected?: boolean }) => {
  return (
    <div className={`workflow-node agent-node ${selected ? 'selected' : ''}`}>
      <div className="node-header">
        <div className="node-header-left">
          <Workflow className="node-icon" size={16} />
          <span className="node-title">{data.label || '智能体节点'}</span>
        </div>
        <div className="node-add-icon">
          <Plus size={16} />
        </div>
      </div>
      <div className="node-content">
        <div className="node-section">
          <div className="node-section-title">智能体</div>
          <div className="node-agent-name">{data.agentName || '未配置智能体'}</div>
        </div>
        <div className="node-section">
          <div className="node-section-title">输入</div>
          <div className="node-variables">
            {data.inputs?.map((input: any, idx: number) => (
              <div key={idx} className="node-variable">
                <span className="variable-name">{input.name}</span>
                <span className="variable-type">{input.type}</span>
              </div>
            )) || (
              <div className="node-variable">
                <span className="variable-name">query</span>
                <span className="variable-type">string</span>
              </div>
            )}
          </div>
        </div>
        <div className="node-section">
          <div className="node-section-title">输出</div>
          <div className="node-variables">
            {data.outputs?.map((output: any, idx: number) => (
              <div key={idx} className="node-variable">
                <span className="variable-name">{output.name}</span>
                <span className="variable-type">{output.type}</span>
              </div>
            )) || (
              <div className="node-variable">
                <span className="variable-name">answer</span>
                <span className="variable-type">string</span>
              </div>
            )}
          </div>
        </div>
      </div>
      <Handle type="target" position={Position.Left} id="input" />
      <Handle type="source" position={Position.Right} id="output" />
    </div>
  )
}

// 结束节点组件
const EndNode = ({ data }: { data: any }) => {
  return (
    <div className="workflow-node end-node">
      <div className="node-header">
        <div className="node-header-left">
          <div className="node-status-indicator end-indicator"></div>
          <span className="node-title">结束</span>
        </div>
      </div>
      <div className="node-content">
        <div className="node-section">
          <div className="node-section-title">输出</div>
          <div className="node-variables">
            {data.outputs?.map((output: any, idx: number) => (
              <div key={idx} className="node-variable">
                <span className="variable-name">{output.name}</span>
                <span className="variable-type">{output.type}</span>
              </div>
            )) || (
              <div className="node-variable">
                <span className="variable-name">answer</span>
                <span className="variable-type">string</span>
              </div>
            )}
          </div>
        </div>
      </div>
      <Handle type="target" position={Position.Left} id="input" />
    </div>
  )
}

const nodeTypes: NodeTypes = {
  start: StartNode,
  agent: AgentNode,
  end: EndNode,
}

// 节点类型定义
const nodeTemplates = [
  { type: 'agent', label: '智能体', icon: Workflow, description: '智能体节点' },
  { type: 'llm', label: 'LLM', icon: FileText, description: '大语言模型节点' },
  { type: 'knowledge', label: '知识库检索', icon: Search, description: '知识库检索节点' },
  { type: 'code', label: '代码', icon: PenTool, description: '代码执行节点' },
]

const initialNodes: Node[] = [
  {
    id: 'start',
    type: 'start',
    position: { x: 100, y: 200 },
    data: { label: '开始', query: '', files: '' },
  },
  {
    id: 'agent1',
    type: 'agent',
    position: { x: 400, y: 200 },
    data: {
      label: '大纲撰写',
      agentName: '大纲撰写Agent_自主规划版',
      inputs: [
        { name: 'query', type: 'string' },
        { name: 'files', type: 'array' },
      ],
      outputs: [
        { name: 'answer', type: 'string' },
      ],
    },
  },
  {
    id: 'agent2',
    type: 'agent',
    position: { x: 700, y: 200 },
    data: {
      label: '深度检索',
      agentName: '深度检索Agent',
      inputs: [
        { name: 'query', type: 'string' },
        { name: 'files', type: 'array' },
      ],
      outputs: [
        { name: 'answer', type: 'string' },
      ],
    },
  },
  {
    id: 'agent3',
    type: 'agent',
    position: { x: 1000, y: 200 },
    data: {
      label: '全文撰写',
      agentName: '全文撰写Agent',
      inputs: [
        { name: 'query', type: 'string' },
        { name: 'files', type: 'array' },
      ],
      outputs: [
        { name: 'answer', type: 'string' },
      ],
    },
  },
  {
    id: 'end',
    type: 'end',
    position: { x: 1300, y: 200 },
    data: {
      label: '结束',
      outputs: [
        { name: 'answer', type: 'string' },
      ],
    },
  },
]

const initialEdges: Edge[] = [
  {
    id: 'e1',
    source: 'start',
    target: 'agent1',
    sourceHandle: 'output',
    targetHandle: 'input',
  },
  {
    id: 'e2',
    source: 'agent1',
    target: 'agent2',
    sourceHandle: 'output',
    targetHandle: 'input',
  },
  {
    id: 'e3',
    source: 'agent2',
    target: 'agent3',
    sourceHandle: 'output',
    targetHandle: 'input',
  },
  {
    id: 'e4',
    source: 'agent3',
    target: 'end',
    sourceHandle: 'output',
    targetHandle: 'input',
  },
]

export default function WorkflowStudio() {
  const [workflowName, setWorkflowName] = useState('写作智能体（模板）')
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [showNodePanel, setShowNodePanel] = useState(false)
  const [draggedNodeType, setDraggedNodeType] = useState<string | null>(null)

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    if (node.type === 'agent') {
      setSelectedNode(node)
      setShowNodePanel(true)
    }
  }, [])

  const handleSave = () => {
    console.log('保存工作流:', { workflowName, nodes, edges })
    alert('工作流已保存！')
  }

  const handleRun = () => {
    console.log('运行工作流:', { workflowName, nodes, edges })
    alert('工作流运行中...')
  }

  const handleClose = () => {
    if (window.opener) {
      window.close()
    } else {
      window.location.href = '/'
    }
  }

  const handleAddNode = (nodeType: string) => {
    const nodeId = `node-${Date.now()}`
    const template = nodeTemplates.find(t => t.type === nodeType)
    
    let newNode: Node
    if (nodeType === 'agent') {
      newNode = {
        id: nodeId,
        type: 'agent',
        position: { x: 500, y: 300 },
        data: {
          label: template?.label || '智能体',
          agentName: '未配置智能体',
          inputs: [
            { name: 'query', type: 'string' },
            { name: 'files', type: 'array' },
          ],
          outputs: [{ name: 'answer', type: 'string' }],
        },
      }
    } else {
      newNode = {
        id: nodeId,
        type: 'agent',
        position: { x: 500, y: 300 },
        data: {
          label: template?.label || '节点',
          agentName: '未配置',
          inputs: [],
          outputs: [{ name: 'output', type: 'string' }],
        },
      }
    }
    
    setNodes((nds) => [...nds, newNode])
  }

  const handleNodeDragStart = (event: React.DragEvent, nodeType: string) => {
    setDraggedNodeType(nodeType)
    event.dataTransfer.effectAllowed = 'move'
  }

  const handlePaneDrop = (event: React.DragEvent) => {
    event.preventDefault()
    if (!draggedNodeType) return

    const reactFlowBounds = (event.target as HTMLElement).closest('.react-flow')?.getBoundingClientRect()
    if (!reactFlowBounds) return

    const position = {
      x: event.clientX - reactFlowBounds.left,
      y: event.clientY - reactFlowBounds.top,
    }

    handleAddNode(draggedNodeType)
    setDraggedNodeType(null)
  }

  const handlePaneDragOver = (event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }

  const updateNodeData = (nodeId: string, newData: any) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, ...newData } } : node
      )
    )
    if (selectedNode?.id === nodeId) {
      setSelectedNode({ ...selectedNode, data: { ...selectedNode.data, ...newData } })
    }
  }

  return (
    <ReactFlowProvider>
      <div className="workflow-studio">
        <div className="workflow-toolbar">
          <div className="toolbar-left">
            <Workflow className="toolbar-icon" size={20} />
            <input
              type="text"
              className="workflow-name-input"
              value={workflowName}
              onChange={(e) => setWorkflowName(e.target.value)}
              placeholder="工作流名称"
            />
          </div>
          <div className="toolbar-right">
            <button className="toolbar-btn save-btn" onClick={handleSave}>
              <Save size={16} />
              <span>保存</span>
            </button>
            <button className="toolbar-btn run-btn" onClick={handleRun}>
              <Play size={16} />
              <span>运行</span>
            </button>
            <button className="toolbar-btn close-btn" onClick={handleClose}>
              <X size={16} />
            </button>
          </div>
        </div>
        <div className="workflow-content">
          <div className="node-palette">
            <div className="palette-title">节点</div>
            {nodeTemplates.map((template) => {
              const Icon = template.icon
              return (
                <div
                  key={template.type}
                  className="palette-item"
                  draggable
                  onDragStart={(e) => handleNodeDragStart(e, template.type)}
                  onClick={() => handleAddNode(template.type)}
                >
                  <Icon size={16} />
                  <span>{template.label}</span>
                </div>
              )
            })}
          </div>
          <div
            className="workflow-canvas"
            onDrop={handlePaneDrop}
            onDragOver={handlePaneDragOver}
          >
            <ReactFlow
              nodes={nodes.map(node => ({
                ...node,
                selected: selectedNode?.id === node.id,
              }))}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              nodeTypes={nodeTypes}
              fitView
            >
              <Background />
              <Controls />
              <MiniMap />
            </ReactFlow>
          </div>
          {showNodePanel && selectedNode && (
            <div className="node-config-panel">
              <div className="panel-header">
                <span className="panel-title">智能体节点</span>
                <button className="panel-close" onClick={() => setShowNodePanel(false)}>
                  <X size={16} />
                </button>
              </div>
              <div className="panel-content">
                <div className="panel-section">
                  <div className="panel-section-title">智能体</div>
                  <div className="panel-agent-info">
                    <div className="agent-name-display">
                      {selectedNode.data.agentName || '未配置智能体'}
                    </div>
                    <button className="config-btn">选择智能体</button>
                  </div>
                </div>
                <div className="panel-section">
                  <div className="panel-section-title">输入</div>
                  <div className="panel-variables">
                    <div className="variable-row">
                      <span className="variable-name">query string</span>
                      <button className="set-variable-btn">设置变量值</button>
                    </div>
                    <div className="variable-row">
                      <span className="variable-name">files array</span>
                      <button className="set-variable-btn">设置变量值</button>
                    </div>
                  </div>
                </div>
                <div className="panel-section">
                  <div className="panel-section-title">输出</div>
                  <div className="panel-variables">
                    {selectedNode.data.outputs?.map((output: any, idx: number) => (
                      <div key={idx} className="variable-row">
                        <span className="variable-name">{output.name} {output.type}</span>
                      </div>
                    )) || (
                      <div className="variable-row">
                        <span className="variable-name">answer string</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ReactFlowProvider>
  )
}

