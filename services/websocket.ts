import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from './config';
import { io, Socket } from 'socket.io-client';

class WebSocketService {
  public socket: Socket | null = null;
  private isConnected = false;

  async connect(): Promise<void> {
    // Se URL não configurada, não tenta conectar (evita crash)
    if (!API_CONFIG.SOCKET_URL || API_CONFIG.SOCKET_URL.includes('MEU SERVIDOR')) {
      console.warn('WebSocket: URL do servidor não configurada em services/config.ts');
      return;
    }

    try {
      const token = await AsyncStorage.getItem('authToken');

      this.socket = io(API_CONFIG.SOCKET_URL, {
        auth: { token },
        transports: ['websocket'],
        reconnectionAttempts: 3,
        timeout: 10000,
      });

      return new Promise((resolve, reject) => {
        let settled = false;

        this.socket!.on('connect', () => {
          this.isConnected = true;
          console.log('WebSocket conectado');
          if (token) {
            this.socket!.emit('authenticate', { token });
          }
          if (!settled) { settled = true; resolve(); }
        });

        this.socket!.on('authenticated', (data: any) => {
          console.log('Autenticado:', data.userId);
        });

        this.socket!.on('connect_error', (error: any) => {
          console.error('Erro de conexão WebSocket:', error.message);
          if (!settled) { settled = true; reject(error); }
        });

        this.socket!.on('auth_error', (error: any) => {
          if (!settled) { settled = true; reject(error); }
        });

        this.socket!.on('disconnect', () => {
          this.isConnected = false;
        });
      });
    } catch (error) {
      console.error('Falha ao conectar WebSocket:', error);
    }
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  joinRoom(roomId: string): void {
    this.socket?.emit('join-room', { roomId });
  }

  leaveRoom(roomId: string): void {
    this.socket?.emit('leave-room', { roomId });
  }

  sendMessage(roomId: string, message: string): void {
    this.socket?.emit('send-message', { roomId, message });
  }

  onMessage(callback: (data: any) => void): void {
    this.socket?.on('new-message', callback);
  }

  onUserJoined(callback: (data: any) => void): void {
    this.socket?.on('user-joined', callback);
  }

  onUserLeft(callback: (data: any) => void): void {
    this.socket?.on('user-left', callback);
  }

  onMatchingFound(callback: (data: any) => void): void {
    this.socket?.on('match-found', callback);
  }

  findMatch(category: string): void {
    this.socket?.emit('find-match', { category });
  }

  cancelMatch(): void {
    this.socket?.emit('cancel-match');
  }

  removeAllListeners(): void {
    this.socket?.removeAllListeners();
  }

  get connected(): boolean {
    return this.isConnected;
  }
}

export const wsService = new WebSocketService();
