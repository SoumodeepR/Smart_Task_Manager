import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Create your account
      </h1>
      <p className="mt-2 mb-7 text-sm leading-6 text-slate-500">
        Sign up to start organizing your tasks.
      </p>
      <RegisterForm />
    </>
  );
}
