import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import axios from "axios"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
import { useUser } from "../hooks/useUser"


const Register = () => {

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    })


     const {user} = useUser()
    
        useEffect(() => {
          if(user) navigate('/')
        },[])

    const [loading, setLoading] = useState(false)

    const navigate = useNavigate();

    const handleInputChange = (event) => {
       
        setFormData({
            ...formData,
            [event.target.id] : event.target.value
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        setLoading(true)
        try {
            const {data} = await axios.post("/api/user/register-user", formData)
            console.log(data)
            toast.success("successfully registered")
            setLoading(false)
            navigate("/login")
        } catch (err) {
          setLoading(false)
          toast.error(err.response.data)
            console.error(err)
        }
    }
  return (
    <div className="w-full">
        <Card className="max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>SingUp to your account</CardTitle>
        <CardDescription>
          SingUp to your account
        </CardDescription>
        <CardAction>
          
        </CardAction>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-6">

            <div className="grid gap-2">
              <Label htmlFor="email">Username</Label>
              <Input
              onChange={handleInputChange}
                id="username"
                type="username"
                placeholder="Enter Your Username"
                
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
              onChange={handleInputChange}
                id="email"
                type="email"
                placeholder="Enter Your Email"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input onChange={handleInputChange} id="password" type="password" placeholder="************" required />
            </div>

             <Button type="submit" className="w-full">
          {loading ? "Registering...." : "Register"}
        </Button>
          </div>
        </form>
      </CardContent>
     
       
     
    </Card>
    </div>
  )
}

export default Register
