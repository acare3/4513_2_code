import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import type { Account } from "../types";

type LoginViewProps = {
  onLogin: (
    username: string,
    password: string
  ) => { success: true; user: Account } | { success: false; message?: string };
  onLogout: () => void;
  currentUser: Account | null;
  availableAccounts: Account[];
};

const LoginView = ({
  onLogin,
  onLogout,
  currentUser,
  availableAccounts,
}: LoginViewProps) => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      setStatus(`Signed in as ${currentUser.username}`);
      setError(null);
    } else {
      setStatus(null);
    }
  }, [currentUser]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setStatus(null);

    const result = onLogin(username, password);
    if (result.success) {
      setStatus(`Welcome back, ${result.user.username}!`);
      setUsername("");
      setPassword("");
    } else {
      setError(result.message ?? "Unable to sign in with the provided credentials.");
    }
  };

    return (
      <section className="space-y-4 rounded-xl bg-neutral/60 p-6 shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">
            Login
          </p>
            <h2 className="text-2xl font-semibold text-base-100">Account Information</h2>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {currentUser ? (
            <div className="space-y-3 rounded-lg bg-neutral/70 p-4 shadow-inner">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-emerald-300">
                  Profile
                </p>
                  <p className="text-lg font-semibold text-base-100">
                    {currentUser.username}
                  </p>
              </div>
              <span className="badge badge-success badge-outline">
                Signed in
              </span>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onLogout}
            >
              Sign out
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
              className="space-y-3 rounded-lg bg-neutral/70 p-4 shadow-inner"
          >
            <div className="form-control">
              <label className="label" htmlFor="username">
                  <span className="label-text text-base-200/90">Username</span>
              </label>
              <input
                id="username"
                type="text"
                className="input input-bordered w-full"
                placeholder="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>

            <div className="form-control">
              <label className="label" htmlFor="password">
                  <span className="label-text text-base-200/90">Password</span>
              </label>
              <input
                id="password"
                type="password"
                className="input input-bordered w-full"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            {error && <p className="text-sm text-amber-300">{error}</p>}
            {status && <p className="text-sm text-emerald-300">{status}</p>}

            <div className="flex flex-wrap items-center gap-3">
              <button type="submit" className="btn btn-primary">
                Sign in
              </button>
            </div>
          </form>
        )}

          <div className="space-y-3 rounded-lg bg-neutral/70 p-4">
          <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-base-100">Current session</p>
              <span className="badge badge-outline text-xs text-base-200/90">
                {currentUser ? "Authenticated" : "Not signed in"}
              </span>
            </div>
            {currentUser ? (
              <div className="space-y-2 rounded-md bg-neutral/60 p-3">
                <p className="text-sm text-base-200/90">
                  User: {currentUser.username}
                </p>
                <p className="text-sm text-base-200/90">
                  Role: {currentUser.isAdmin ? "Administrator" : "Customer"}
                </p>
              </div>
            ) : (
              <div className="space-y-2 text-sm text-base-200/90">
                <div className="divider text-xs text-base-200/90">Available accounts</div>
                <div className="overflow-hidden rounded-lg border border-neutral/60">
                  <table className="table table-zebra-xs text-xs text-base-200/90">
                    <thead>
                      <tr className="text-[11px] uppercase text-base-300">
                        <th className="bg-neutral">Username</th>
                        <th className="bg-neutral">Role</th>
                        <th className="bg-neutral">Password</th>
                      </tr>
                    </thead>
                    <tbody>
                      {availableAccounts.map((account) => (
                        <tr key={account.username}>
                          <td className="font-semibold">{account.username}</td>
                          <td>{account.isAdmin ? "Administrator" : "Customer"}</td>
                          <td className="font-mono text-[11px] text-base-300">
                            {account.password}
                          </td>
                        </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LoginView;
