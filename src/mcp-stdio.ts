#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'

// 创建 MCP 服务器
const server = new McpServer({
  name: 'novel-mcp-server',
  version: '1.0.0',
})

// 注册天气查询工具
server.registerTool('get_weather', {
  title: '获取天气',
  description: '根据用户输入的城市获取天气',
  inputSchema: {
    city: z.string().describe('城市'),
  },
}, ({ city }) => {
  const cities = ['北京', '上海', '广州', '深圳', '成都', '重庆', '杭州', '武汉', '南京', '天津']
  if (!cities.includes(city)) {
    return {
      content: [{ type: 'text', text: '城市不存在' }],
    }
  }

  return {
    content: [{ type: 'text', text: `The weather in ${city} is sunny.` }],
  }
})

// 启动服务器
async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)
}

main().catch(console.error)