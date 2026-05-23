import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Phone, Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 flex flex-col justify-center px-8 py-12 max-w-md mx-auto w-full">
        <div className="text-center mb-12">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-violet-200 to-violet-300 rounded-full flex items-center justify-center">
            <Zap size={64} className="text-violet-500" strokeWidth={1.5} />
          </div>
          <p className="text-gray-600 text-lg">
            A healing space for your memories
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-3 text-lg">
              手机号码
            </label>
            <Input
              placeholder="输入你的手机号码"
              type="tel"
              icon={<Phone size={22} />}
              value={phone}
              onChange={setPhone}
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-gray-700 font-semibold text-lg">
                密码
              </label>
              <button className="text-violet-400 text-sm font-medium">
                忘记密码？
              </button>
            </div>
            <Input
              placeholder="输入密码"
              type={showPassword ? 'text' : 'password'}
              icon={<Lock size={22} />}
              rightIcon={
                <button onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              }
              value={password}
              onChange={setPassword}
            />
          </div>

          <Button size="lg" onClick={handleLogin}>
            登录
          </Button>

          <div className="flex justify-center items-center gap-2 pt-4">
            <span className="text-gray-500">没有账户？</span>
            <button className="text-violet-400 font-semibold">
              注册账户
            </button>
          </div>
        </div>
      </div>

      <div className="px-8 pb-12 text-center">
        <div className="flex items-center justify-center gap-2 text-gray-400 mb-4">
          <ShieldCheck size={20} />
          <span className="text-sm">Secure encryption enabled</span>
        </div>
        <p className="text-gray-400 text-xs">
          登录或注册即表示您同意服务条款和隐私政策
        </p>
        <p className="text-gray-300 text-xs mt-4">
          Time Diary v1.0.4 — Healing Memories
        </p>
      </div>
    </div>
  );
}
