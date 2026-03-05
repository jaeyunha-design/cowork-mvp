// server/ws-server.js
// y-websocket 서버 - 포트 1234에서 실행
// 각 워크스페이스 ID가 별도의 Yjs 문서 룸으로 동작

const { WebSocketServer } = require('ws')
const { setupWSConnection } = require('y-websocket/bin/utils')
const http = require('http')

const PORT = process.env.WS_PORT || 1234
const HOST = process.env.WS_HOST || 'localhost'

const server = http.createServer((req, res) => {
  // Health check endpoint
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ status: 'ok', port: PORT }))
    return
  }
  res.writeHead(404)
  res.end()
})

const wss = new WebSocketServer({ server })

wss.on('connection', (ws, req) => {
  // URL 형식: ws://localhost:1234/{workspace-id}
  const roomName = req.url?.slice(1) || 'default'
  console.log(`[WS] New connection to room: ${roomName}`)
  
  setupWSConnection(ws, req, {
    docName: roomName,
    gc: true, // 가비지 컬렉션 활성화
  })

  ws.on('close', () => {
    console.log(`[WS] Connection closed in room: ${roomName}`)
  })
})

server.listen(PORT, HOST, () => {
  console.log(`✅ y-websocket server running at ws://${HOST}:${PORT}`)
  console.log(`   Health check: http://${HOST}:${PORT}/health`)
})

process.on('SIGTERM', () => {
  console.log('Shutting down WebSocket server...')
  wss.close()
  server.close()
})
