import { Button } from "@/components/ui/button";
import * as card from "@/components/ui/card";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function Login() {
  return (
    <card.Card className="w-full max-w-sm">
      <card.CardHeader>
        <Label className="text-lg">
          Log in to your account
        </Label>
      </card.CardHeader>
      <card.CardContent>
        <div className="flex flex-col gap-6">
        <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input id="password" type="password" required />
              </div>
            </div>
          </form>
          <span className="flex w-full justify-between pt-4 gap-4">
            <Button type="submit" className="w-full">
              Login
            </Button>

          </span>
        </div>
      </card.CardContent>
    </card.Card>
  );
}
