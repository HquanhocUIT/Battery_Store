import Link from "next/link";
import { signIn, signUp } from "@/app/actions/auth";

const inputClass =
  "mt-1.5 min-h-12 w-full rounded-xl border border-[var(--line)] bg-white px-4 text-base text-[var(--ink)] outline-none transition placeholder:text-slate-400 focus:border-[var(--forest)] focus:ring-2 focus:ring-[var(--forest)]/15";

export function SignInForm({
  admin = false,
  error,
  redirectTo,
}: {
  admin?: boolean;
  error?: string;
  redirectTo?: string;
}) {
  const signInErrors: Record<string, string> = {
    "not-admin": "Tài khoản này chưa được cấp quyền quản trị.",
    configuration: "Đăng nhập hiện chưa khả dụng. Vui lòng thử lại sau.",
    missing: "Vui lòng nhập email và mật khẩu.",
    invalid: "Không đăng nhập được. Hãy kiểm tra lại thông tin.",
  };
  const errorMessage = error ? signInErrors[error] ?? "Không đăng nhập được. Hãy kiểm tra lại thông tin." : null;

  return (
    <form action={signIn} className="space-y-4">
      {admin && <input type="hidden" name="adminLogin" value="true" />}
      <input type="hidden" name="redirectTo" value={admin ? "/admin" : redirectTo ?? "/tai-khoan"} />
      <label className="block text-sm font-semibold text-[var(--ink)]">
        Email
        <input className={inputClass} name="email" type="email" autoComplete="email" required />
      </label>
      <label className="block text-sm font-semibold text-[var(--ink)]">
        Mật khẩu
        <input className={inputClass} name="password" type="password" autoComplete="current-password" required />
      </label>
      {errorMessage && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {errorMessage}
        </p>
      )}
      <button type="submit" className="min-h-12 w-full rounded-full bg-[var(--action)] px-5 text-sm font-bold text-[var(--on-action)] transition hover:bg-[var(--action-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)]">
        Đăng nhập
      </button>
      {!admin && (
        <p className="text-center text-sm text-[var(--muted)]">
          Chưa có tài khoản? <Link href="/dang-ky" className="font-bold text-[var(--forest)] hover:underline">Đăng ký</Link>
        </p>
      )}
    </form>
  );
}

export function SignUpForm({ error, registered }: { error?: string; registered?: boolean }) {
  return (
    <form action={signUp} className="space-y-4">
      <label className="block text-sm font-semibold text-[var(--ink)]">
        Họ và tên
        <input className={inputClass} name="fullName" autoComplete="name" required />
      </label>
      <label className="block text-sm font-semibold text-[var(--ink)]">
        Số điện thoại <span className="font-normal text-[var(--muted)]">(không bắt buộc)</span>
        <input className={inputClass} name="phone" type="tel" autoComplete="tel" />
      </label>
      <label className="block text-sm font-semibold text-[var(--ink)]">
        Email
        <input className={inputClass} name="email" type="email" autoComplete="email" required />
      </label>
      <label className="block text-sm font-semibold text-[var(--ink)]">
        Mật khẩu
        <input className={inputClass} name="password" type="password" minLength={8} autoComplete="new-password" required />
      </label>
      {registered && (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900" role="status">
          Đã nhận thông tin đăng ký. Hãy xác nhận email nếu Supabase yêu cầu, sau đó đăng nhập.
        </p>
      )}
      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {error === "configuration"
            ? "Đăng ký hiện chưa khả dụng. Vui lòng thử lại sau."
            : error === "invalid"
              ? "Hãy kiểm tra lại họ tên, email và mật khẩu."
              : "Chưa tạo được tài khoản. Email có thể đã được đăng ký."}
        </p>
      )}
      <button type="submit" className="min-h-12 w-full rounded-full bg-[var(--action)] px-5 text-sm font-bold text-[var(--on-action)] transition hover:bg-[var(--action-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)]">
        Tạo tài khoản
      </button>
      <p className="text-center text-sm text-[var(--muted)]">
        Đã có tài khoản? <Link href="/dang-nhap" className="font-bold text-[var(--forest)] hover:underline">Đăng nhập</Link>
      </p>
    </form>
  );
}
