import LoginBtn from "./LoginBtn";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-block p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg mb-4">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-md"></div>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Bem-vindo de volta
          </h1>
          <p className="text-gray-600">
            Faça login para acessar sua conta
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-lg border p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Acessar Sistema
            </h2>
            <p className="text-gray-500">
              Entre com sua conta do Google
            </p>
          </div>

          {/* Login Button */}
          <div className="mb-8">
            <LoginBtn />
          </div>

          {/* Divider */}
          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">
                ou entre com email
              </span>
            </div>
          </div>

          {/* Email Form (Placeholder) */}
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="seu@email.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                disabled
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                disabled
              />
            </div>
            <button
              type="button"
              className="w-full py-3 bg-gray-100 text-gray-500 rounded-lg font-medium hover:bg-gray-200 transition-colors cursor-not-allowed"
              disabled
            >
              Entrar com Email
            </button>
          </form>

          {/* Info */}
          <div className="mt-8 pt-8 border-t border-gray-100">
            <p className="text-center text-sm text-gray-500">
              Ao continuar, você concorda com nossos{" "}
              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                Termos
              </a>{" "}
              e{" "}
              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                Privacidade
              </a>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Não tem uma conta?{" "}
            <span className="text-gray-700 font-medium">
              O login com Google cria automaticamente
            </span>
          </p>
          <div className="mt-4 flex justify-center space-x-6">
            <a href="#" className="text-sm text-gray-500 hover:text-gray-700">
              Ajuda
            </a>
            <a href="#" className="text-sm text-gray-500 hover:text-gray-700">
              Contato
            </a>
            <a href="#" className="text-sm text-gray-500 hover:text-gray-700">
              Suporte
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}