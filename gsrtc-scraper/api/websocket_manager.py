"""
WebSocket manager for real-time updates to Pilgrim Dashboard
"""

from fastapi import WebSocket, WebSocketDisconnect
from typing import List, Dict, Any
import json
import asyncio
from loguru import logger


class WebSocketManager:
    """Manage WebSocket connections for real-time updates"""
    
    def __init__(self):
        self.active_connections: List[WebSocket] = []
        self.connection_info: Dict[WebSocket, Dict[str, Any]] = {}
    
    async def connect(self, websocket: WebSocket, client_info: Dict[str, Any] = None):
        """Accept new WebSocket connection"""
        await websocket.accept()
        self.active_connections.append(websocket)
        
        # Store connection info
        self.connection_info[websocket] = {
            "connected_at": asyncio.get_event_loop().time(),
            "client_info": client_info or {},
            "messages_sent": 0
        }
        
        logger.info(f"WebSocket client connected. Total connections: {len(self.active_connections)}")
        
        # Send welcome message
        await self.send_personal_message({
            "type": "welcome",
            "message": "Connected to GSRTC Live Bus Updates",
            "timestamp": asyncio.get_event_loop().time()
        }, websocket)
    
    def disconnect(self, websocket: WebSocket):
        """Remove WebSocket connection"""
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
        
        if websocket in self.connection_info:
            connection_duration = asyncio.get_event_loop().time() - self.connection_info[websocket]["connected_at"]
            messages_sent = self.connection_info[websocket]["messages_sent"]
            del self.connection_info[websocket]
            
            logger.info(
                f"WebSocket client disconnected. "
                f"Duration: {connection_duration:.1f}s, Messages sent: {messages_sent}. "
                f"Remaining connections: {len(self.active_connections)}"
            )
    
    async def send_personal_message(self, message: Dict[str, Any], websocket: WebSocket):
        """Send message to specific WebSocket connection"""
        try:
            await websocket.send_text(json.dumps(message, default=str))
            
            # Update stats
            if websocket in self.connection_info:
                self.connection_info[websocket]["messages_sent"] += 1
                
        except Exception as e:
            logger.error(f"Error sending personal message: {e}")
            self.disconnect(websocket)
    
    async def broadcast(self, message: str):
        """Broadcast message to all connected clients"""
        if not self.active_connections:
            return
        
        disconnected = []
        
        for connection in self.active_connections:
            try:
                await connection.send_text(message)
                
                # Update stats
                if connection in self.connection_info:
                    self.connection_info[connection]["messages_sent"] += 1
                    
            except Exception as e:
                logger.error(f"Error broadcasting to client: {e}")
                disconnected.append(connection)
        
        # Clean up disconnected clients
        for connection in disconnected:
            self.disconnect(connection)
        
        if disconnected:
            logger.warning(f"Removed {len(disconnected)} disconnected clients during broadcast")
    
    async def broadcast_to_subset(self, message: str, filter_func=None):
        """Broadcast message to filtered subset of clients"""
        if not self.active_connections:
            return
        
        disconnected = []
        sent_count = 0
        
        for connection in self.active_connections:
            # Apply filter if provided
            if filter_func and not filter_func(self.connection_info.get(connection, {})):
                continue
            
            try:
                await connection.send_text(message)
                sent_count += 1
                
                # Update stats
                if connection in self.connection_info:
                    self.connection_info[connection]["messages_sent"] += 1
                    
            except Exception as e:
                logger.error(f"Error broadcasting to filtered client: {e}")
                disconnected.append(connection)
        
        # Clean up disconnected clients
        for connection in disconnected:
            self.disconnect(connection)
        
        logger.debug(f"Broadcast sent to {sent_count} filtered clients")
    
    def get_stats(self) -> Dict[str, Any]:
        """Get WebSocket connection statistics"""
        total_connections = len(self.active_connections)
        total_messages = sum(
            info["messages_sent"] for info in self.connection_info.values()
        )
        
        avg_connection_time = 0
        if self.connection_info:
            current_time = asyncio.get_event_loop().time()
            avg_connection_time = sum(
                current_time - info["connected_at"] 
                for info in self.connection_info.values()
            ) / len(self.connection_info)
        
        return {
            "total_connections": total_connections,
            "total_messages_sent": total_messages,
            "average_connection_duration": avg_connection_time,
            "connection_details": [
                {
                    "connected_duration": asyncio.get_event_loop().time() - info["connected_at"],
                    "messages_sent": info["messages_sent"],
                    "client_info": info["client_info"]
                }
                for info in self.connection_info.values()
            ]
        }