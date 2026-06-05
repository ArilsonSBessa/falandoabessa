import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from './config';

class ApiService {
  private baseUrl: string;
  constructor() { this.baseUrl = API_CONFIG.BASE_URL; }

  private async getAuthToken(): Promise<string | null> {
    return await AsyncStorage.getItem('authToken');
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = await this.getAuthToken();
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      ...options,
    };
    const url = `${this.baseUrl}${endpoint}`;
    let response: Response;
    try {
      response = await fetch(url, config);
    } catch (err: any) {
      throw new Error('Sem conexao com o servidor.');
    }
    let body: any;
    try { body = await response.json(); } catch { throw new Error('Resposta invalida.'); }
    if (!response.ok) throw new Error(body?.message || `Erro ${response.status}`);
    return body as T;
  }

  async login(email: string, password: string) {
    const body = await this.request<any>('auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    const data = body?.data ?? body;
    if (data?.token) await AsyncStorage.setItem('authToken', data.token);
    if (data?.user) await AsyncStorage.setItem('currentUser', JSON.stringify(data.user));
    return data;
  }

  async register(username: string, email: string, password: string) {
    const body = await this.request<any>('auth/register', { method: 'POST', body: JSON.stringify({ username, email, password }) });
    const data = body?.data ?? body;
    if (data?.token) await AsyncStorage.setItem('authToken', data.token);
    if (data?.user) await AsyncStorage.setItem('currentUser', JSON.stringify(data.user));
    return data;
  }

  async logout() {
    try { await this.request('auth/logout', { method: 'POST' }); } catch (_) {}
    await AsyncStorage.multiRemove(['authToken', 'currentUser']);
  }

  async getUserProfile() {
    const body = await this.request<any>('auth/profile');
    return body?.data ?? body;
  }
}

export const apiService = new ApiService();
