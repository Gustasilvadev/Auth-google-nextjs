"use client";

import { useSession, signOut } from "next-auth/react";
import { redirect } from "next/navigation";
import Image from "next/image";
import { LogOut, User, Mail, Shield } from "lucide-react";

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando sua conta...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    redirect("/");
  }

  const user = session.user;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-xl font-semibold text-gray-800">Dashboard</span>
            </div>
            
            <div className="flex items-center space-x-3">
              {user?.image ? (
                <Image 
                  src={user.image} 
                  alt={user?.name || "User"} 
                  width={40} 
                  height={40}
                  className="rounded-full border-2 border-white shadow"
                />
              ) : (
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {user?.name?.charAt(0) || "U"}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white mb-8">
          <div>
            <h1 className="text-2xl font-bold">
              Olá, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-blue-100 mt-1">
              Bem-vindo(a) ao seu painel
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - User Profile */}
          <div className="lg:col-span-2">
            {/* Profile Card */}
            <div className="bg-white rounded-xl shadow border p-6">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <User className="w-5 h-5 mr-2 text-blue-500" />
                  Perfil do Usuário
                </h2>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                {user?.image ? (
                  <Image 
                    src={user.image} 
                    alt={user?.name || "User"} 
                    width={100} 
                    height={100}
                    className="rounded-xl shadow border-2 border-white"
                  />
                ) : (
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-3xl font-bold shadow">
                    {user?.name?.charAt(0) || "U"}
                  </div>
                )}
                
                <div className="flex-1 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-500 flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        Nome Completo
                      </label>
                      <div className="p-3 bg-gray-50 rounded-lg border">
                        <p className="font-medium">{user?.name}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-500 flex items-center">
                        <Mail className="w-4 h-4 mr-2" />
                        Email
                      </label>
                      <div className="p-3 bg-gray-50 rounded-lg border">
                        <p className="font-medium">{user?.email}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="bg-white border rounded-xl p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <p className="text-xl font-bold text-gray-800">Ativo</p>
                  </div>
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                </div>
              </div>
              
              <div className="bg-white border rounded-xl p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Autenticação</p>
                    <p className="text-xl font-bold text-gray-800">Google</p>
                  </div>
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Security Section */}
          <div>
            {/* Security Actions */}
            <div className="bg-white rounded-xl shadow border p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                <Shield className="w-5 h-5 mr-2 text-green-500" />
                Segurança da Conta
              </h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm">Sessão Ativa</span>
                  <span className="text-green-600 text-sm font-medium">1 dispositivo</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm">Conta Verificada</span>
                  <span className="text-green-600 text-sm font-medium">Sim</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm">Proteção</span>
                  <span className="text-blue-600 text-sm font-medium">Ativa</span>
                </div>
              </div>
              
              <div className="pt-6 border-t">
                <button 
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="w-full flex items-center justify-center gap-2 p-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  Sair da Conta
                </button>
                
                <p className="text-xs text-gray-500 text-center mt-4">
                  Último acesso: Hoje
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Footer */}
      <footer className="mt-12 border-t bg-white py-6">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center text-sm text-gray-500">
            <p>© 2024 Dashboard</p>
          </div>
        </div>
      </footer>
    </div>
  );
}