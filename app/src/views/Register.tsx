import { Button } from "@/components/ui/button";
import * as card from "@/components/ui/card";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import UsersService from "@/utils/auth";
import axios from "axios";
import { useNavigate } from "react-router";

export function Register() {
  const navigate = useNavigate();

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    try {
      await UsersService.register({
        firstName: form.get("firstName") as string,
        lastName: form.get("lastName") as string,
        email: form.get("email") as string,
        username: form.get("username") as string,
        password: form.get("password") as string,
      })
      // Redirect
      navigate('/home');
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.log(err.message, err.code);
          console.log(err.response?.status, err.response?.data);
        }
    }
  }

  return (
    <card.Card className="w-full max-w-sm">
      <card.CardHeader>
        <Label className="text-lg">
          Register an account
        </Label>
      </card.CardHeader>
      <card.CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  placeholder="John"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  placeholder="Doe"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  name="username"
                  placeholder="JohnDoe21"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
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
          <label className="flex gap-1 justify-center">Have an account? <a className="text-blue-600 underline hover:text-blue-800 cursor-pointer" onClick={() => navigate('/login')}> Login</a></label>
            <span className="flex w-full justify-between pt-4 gap-4">
              <Button type="submit" className="w-full">
                Create Account
              </Button>
            </span>
          </form>
      </card.CardContent>
    </card.Card>
  );
}
