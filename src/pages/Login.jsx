import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, AlertCircle, Mail, Lock, Phone, Car, ShieldCheck } from "lucide-react";
import { onSignup, onLogin, onClearAuthError } from "../store/actions";
import { Profile } from "./Profile";
import { useAppDispatch, useAppSelector } from "../store/hooks";

const Login = () => {
  const { user, authPending, authError } = useAppSelector(
    (state) => state.userReducer
  );
  const dispatch = useAppDispatch();

  const { token } = user;

  const [isSignup, setSignup] = useState(false);

  const switchMode = (signup) => {
    setSignup(signup);
    if (authError) dispatch(onClearAuthError());
  };

  const clearErrorOnEdit = () => {
    if (authError) dispatch(onClearAuthError());
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupPhone, setSignupPhone] = useState("");

  const userSignup = (event) => {
    event.preventDefault();
    dispatch(
      onSignup({
        email: signupEmail,
        password: signupPassword,
        phone: signupPhone,
      })
    );
  };

  const userLogin = (event) => {
    event.preventDefault();
    dispatch(onLogin({ email, password }));
  };

  if (token) {
    return <Profile />;
  }

  const inputStyle =
    "w-full pl-11 pr-4 py-3 bg-neutral-900/90 border border-white/10 hover:border-white/20 focus:border-amber-400/80 rounded-xl text-white placeholder-neutral-500 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all shadow-inner";

  const errorBanner = authError && (
    <div
      id="auth-error"
      role="alert"
      className="flex items-start gap-3 mb-5 p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-red-300 text-xs sm:text-sm animate-fade-in"
    >
      <AlertCircle size={18} aria-hidden="true" className="shrink-0 mt-0.5 text-red-400" />
      <span>{authError}</span>
    </div>
  );

  const submitButtonProps = {
    disabled: authPending,
    className:
      "w-full py-3.5 mt-3 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold text-base shadow-[0_4px_25px_rgba(245,158,11,0.3)] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2",
    type: "submit",
  };

  const invalidProps = authError
    ? { "aria-invalid": true, "aria-describedby": "auth-error" }
    : {};

  const loginForm = (
    <form className="flex flex-col gap-4" onSubmit={userLogin}>
      <div>
        <label htmlFor="login-email" className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2">
          Correo Electrónico
        </label>
        <div className="relative">
          <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none" />
          <input
            id="login-email"
            className={inputStyle}
            type="email"
            required
            autoComplete="email"
            placeholder="cliente@ejemplo.com"
            value={email}
            {...invalidProps}
            onChange={(e) => {
              setEmail(e.target.value);
              clearErrorOnEdit();
            }}
          />
        </div>
      </div>

      <div>
        <label htmlFor="login-password" className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2">
          Contraseña
        </label>
        <div className="relative">
          <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none" />
          <input
            id="login-password"
            className={inputStyle}
            type="password"
            required
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            {...invalidProps}
            onChange={(e) => {
              setPassword(e.target.value);
              clearErrorOnEdit();
            }}
          />
        </div>
      </div>

      <button {...submitButtonProps}>
        {authPending ? (
          <>
            <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            <span>Verificando credenciales...</span>
          </>
        ) : (
          <span>Iniciar Sesión</span>
        )}
      </button>
    </form>
  );

  const signUpForm = (
    <form className="flex flex-col gap-4" onSubmit={userSignup}>
      <div>
        <label htmlFor="signup-email" className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2">
          Correo Electrónico
        </label>
        <div className="relative">
          <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none" />
          <input
            id="signup-email"
            className={inputStyle}
            type="email"
            required
            autoComplete="email"
            placeholder="cliente@ejemplo.com"
            value={signupEmail}
            {...invalidProps}
            onChange={(e) => {
              setSignupEmail(e.target.value);
              clearErrorOnEdit();
            }}
          />
        </div>
      </div>

      <div>
        <label htmlFor="signup-password" className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2">
          Contraseña
        </label>
        <div className="relative">
          <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none" />
          <input
            id="signup-password"
            className={inputStyle}
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            placeholder="Mínimo 6 caracteres"
            value={signupPassword}
            onChange={(e) => {
              setSignupPassword(e.target.value);
              clearErrorOnEdit();
            }}
          />
        </div>
      </div>

      <div>
        <label htmlFor="signup-phone" className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-2">
          Número de Teléfono
        </label>
        <div className="relative">
          <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none" />
          <input
            id="signup-phone"
            className={inputStyle}
            type="tel"
            required
            autoComplete="tel"
            placeholder="300 123 4567"
            value={signupPhone}
            onChange={(e) => {
              setSignupPhone(e.target.value);
              clearErrorOnEdit();
            }}
          />
        </div>
      </div>

      <button {...submitButtonProps}>
        {authPending ? (
          <>
            <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            <span>Creando tu cuenta VIP...</span>
          </>
        ) : (
          <span>Crear Cuenta Exclusiva</span>
        )}
      </button>
    </form>
  );

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden selection:bg-amber-400 selection:text-black">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-neutral-400 hover:text-amber-400 transition-colors mb-6 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Volver al inicio</span>
        </Link>

        {/* Auth Glass Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#141414] to-[#0D0D0D] border border-white/10 shadow-2xl backdrop-blur-xl">
          
          {/* Brand header */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 text-black mx-auto flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(245,158,11,0.35)]">
              <Car size={24} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              {isSignup ? "Únete a Autos Énfasis" : "Acceso de Clientes"}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              {isSignup
                ? "Regístrate para reservar vehículos, guardar favoritos y gestionar compras."
                : "Accede para consultar tu carrito, pedidos y vehículos guardados."}
            </p>
          </div>

          {/* Segmented Control */}
          <div
            role="tablist"
            aria-label="Acceso a la cuenta"
            className="flex p-1 bg-black/60 rounded-xl border border-white/5 mb-6"
          >
            {[
              { key: "login", label: "Iniciar Sesión" },
              { key: "signup", label: "Crear Cuenta" },
            ].map(({ key, label }) => {
              const selected = (key === "signup") === isSignup;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="auth-panel"
                  onClick={() => switchMode(key === "signup")}
                  className={`flex-1 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-200 ${
                    selected
                      ? "bg-amber-400 text-black shadow-md"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Form container */}
          <div id="auth-panel" role="tabpanel">
            {errorBanner}
            {isSignup ? signUpForm : loginForm}
          </div>

          {/* Security footnote */}
          <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-center gap-2 text-[11px] text-neutral-500">
            <ShieldCheck size={14} className="text-amber-400" />
            <span>Conexión encriptada SSL de alta seguridad</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export { Login };

