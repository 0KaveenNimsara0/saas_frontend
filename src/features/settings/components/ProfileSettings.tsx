import { Avatar } from "@/components/ui/Avatar"
import { Button } from "@/components/ui/Button"
import { Card,CardContent,CardDescription,CardHeader,CardTitle } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { TabsContent } from "@/components/ui/Tabs"
import { useToast } from "@/components/ui/Toast"
import { useAuth } from "@/features/auth/AuthContext"
import React,{ useState } from "react"


export function ProfileSettings() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [name, setName] = useState(user?.name || "Alexander Hayes")
  const [bio, setBio] = useState(user?.bio || "")
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "Profile Saved",
      description: "Your user attributes and profile metadata have been updated.",
      variant: "success",
    })
  }


  return (<TabsContent value="profile" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Public Profile</CardTitle>
              <CardDescription>This information will be displayed to your workspace collaborators.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar src={user?.avatar} fallback={user?.name} size="xl" />
                  <div>
                    <Button type="button" variant="outline" size="sm">Change Avatar</Button>
                    <p className="text-[11px] text-muted-foreground mt-1">JPG, GIF or PNG. Max size 2MB.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1">Full Name</label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1">Email Address</label>
                    <Input value={user?.email || ""} disabled />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">Bio</label>
                  <Input value={bio} onChange={(e) => setBio(e.target.value)} />
                </div>

                <div className="flex justify-end pt-2">
                  <Button type="submit" size="sm">Save Changes</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>)
}
