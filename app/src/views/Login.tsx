import { Button } from "@/components/ui/button";
import * as card from "@/components/ui/card";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { UserResponse } from "@/types/user";
import UsersService from "@/utils/auth";
import type React from "react";
import { useState } from "react";
import { useNavigate } from "react-router";

export function Login() {

  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    try {
      const data : UserResponse = await UsersService.login({
        email: form.get("email") as string,
        password: form.get("password") as string,
      })
      // Redirect
      navigate('/register');
      console.log(data);
    } catch {
      setError("Invalid email or password")
    }
  }

  return (
    <card.Card className="w-full max-w-sm">
      <card.CardHeader>
        <Label className="text-lg">
          Log in to your account
        </Label>
      </card.CardHeader>
      <card.CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="JohnDoe@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input id="password" name="password" type="password" required />
              </div>
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <label className="flex gap-1 justify-center">Don't have an account? <a className="text-blue-600 underline hover:text-blue-800 cursor-pointer" onClick={() => navigate('/register')}> Register</a></label>
          <span className="flex w-full justify-between pt-4 gap-4">
          <Button
              type="submit"
              className="w-full">
              Login
            </Button>
          </span>
          </form>
      </card.CardContent>
    </card.Card>
  );
}
