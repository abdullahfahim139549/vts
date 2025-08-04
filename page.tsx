"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Clock, Phone, Home, Car, Plus, Bell } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface VehicleTrackingUser {
  firstName: string
  lastName: string
  email: string
  mobile: string
}

interface Driver {
  id: string
  name: string
  photo: string
  mobile: string
  home: string
  vehicleNumber: string
}

interface Vehicle {
  id: string
  number: string
  route: string
  scheduledTime: string
  status: "scheduled" | "running" | "delayed" | "completed"
  driver: Driver
}

export default function VehicleTrackingApp() {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<VehicleTrackingUser | null>(null)
  const [isRegistered, setIsRegistered] = useState(false)
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [currentTime, setCurrentTime] = useState(new Date())
  const { toast } = useToast()

  // Sample data
  const sampleVehicles: Vehicle[] = [
    {
      id: "1",
      number: "ঢাকা-মেট্রো-গ-১২-৩৪৫৬",
      route: "বান্দেরহাট থেকে দত্তবাড়ি রোড",
      scheduledTime: "08:30",
      status: "running",
      driver: {
        id: "1",
        name: "মোহাম্মদ রহিম",
        photo: "/professional-driver.png",
        mobile: "+৮৮০১৭১২৩৪৫৬৭৮",
        home: "মিরপুর, ঢাকা",
        vehicleNumber: "ঢাকা-মেট্রো-গ-১২-৩৪৫৬",
      },
    },
    {
      id: "2",
      number: "ঢাকা-মেট্রো-খ-৯৮-৭৬৫৪",
      route: "দত্তবাড়ি রোড থেকে বান্দেরহাট",
      scheduledTime: "09:15",
      status: "scheduled",
      driver: {
        id: "2",
        name: "আব্দুল করিম",
        photo: "/professional-driver.png",
        mobile: "+৮৮০১৮১২৩৪৫৬৭৮",
        home: "উত্তরা, ঢাকা",
        vehicleNumber: "ঢাকা-মেট্রো-খ-৯৮-৭৬৫৪",
      },
    },
  ]

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)

    // Check if user is already registered
    const savedUser = localStorage.getItem("vehicleTrackingUser")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setIsRegistered(true)
    }

    // Set sample vehicles
    setVehicles(sampleVehicles)

    // Update current time every minute
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)

    return () => {
      clearTimeout(timer)
      clearInterval(timeInterval)
    }
  }, [])

  const handleRegistration = async (formData: FormData) => {
    const userData = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      mobile: formData.get("mobile") as string,
    }

    // Save to localStorage
    localStorage.setItem("vehicleTrackingUser", JSON.stringify(userData))
    setUser(userData)
    setIsRegistered(true)

    // Send to Google Sheets (simulated)
    try {
      await sendToGoogleSheets(userData)
      toast({
        title: "Registration Successful!",
        description: `Welcome ${userData.firstName}! Your details have been saved.`,
      })
    } catch (error) {
      toast({
        title: "Registration Completed",
        description: `Welcome ${userData.firstName}! (Google Sheets integration pending)`,
      })
    }
  }

  const sendToGoogleSheets = async (userData: VehicleTrackingUser) => {
    // This would integrate with Google Sheets API
    // For demo purposes, we'll simulate the API call
    console.log("Sending to Google Sheets:", userData)

    // In a real implementation, you would use Google Sheets API
    // const response = await fetch('/api/google-sheets', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(userData)
    // })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "running":
        return "bg-blue-500"
      case "scheduled":
        return "bg-green-500"
      case "delayed":
        return "bg-yellow-500"
      case "completed":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "running":
        return "চলমান"
      case "scheduled":
        return "নির্ধারিত"
      case "delayed":
        return "বিলম্বিত"
      case "completed":
        return "সম্পন্ন"
      default:
        return "অজানা"
    }
  }

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <div className="loading-text">Vehicle Tracking System</div>
        <div className="text-white text-sm mt-2">Loading...</div>
      </div>
    )
  }

  if (!isRegistered) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md android-optimized">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-blue-600">Vehicle Tracking System</CardTitle>
            <CardDescription>Register to access the vehicle tracking system</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={handleRegistration} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  className="android-input"
                  placeholder="Enter your first name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  type="text"
                  required
                  className="android-input"
                  placeholder="Enter your last name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="android-input"
                  placeholder="Enter your email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  required
                  className="android-input"
                  placeholder="Enter your mobile number"
                />
              </div>
              <Button type="submit" className="w-full android-button">
                Register
              </Button>
            </form>
            <div className="mt-6 text-center text-xs text-gray-500">Developed by Abdullah Fahim</div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Car className="h-8 w-8 text-blue-600 mr-2" />
              <h1 className="text-xl font-bold text-gray-900">Vehicle Tracker</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Bell className="h-5 w-5 text-gray-400" />
              <div className="text-sm text-gray-600">Welcome, {user?.firstName}!</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs defaultValue="vehicles" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
            <TabsTrigger value="drivers">Drivers</TabsTrigger>
          </TabsList>

          <TabsContent value="vehicles" className="space-y-6">
            {/* Current Time */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <span className="text-lg font-semibold">
                      Current Time:{" "}
                      {currentTime.toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <Button size="sm" className="android-button">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Vehicle
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Vehicle List */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {vehicles.map((vehicle) => (
                <Card key={vehicle.id} className="vehicle-card">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg bengali-text">{vehicle.number}</CardTitle>
                      <Badge className={`${getStatusColor(vehicle.status)} text-white`}>
                        {getStatusText(vehicle.status)}
                      </Badge>
                    </div>
                    <CardDescription className="bengali-text">{vehicle.route}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Scheduled: {vehicle.scheduledTime}</span>
                    </div>

                    {/* Driver Info */}
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={vehicle.driver.photo || "/placeholder.svg"} />
                        <AvatarFallback>{vehicle.driver.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 bengali-text">{vehicle.driver.name}</p>
                        <p className="text-xs text-gray-500 bengali-text">{vehicle.driver.mobile}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="drivers" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Driver Details</h2>
              <Button className="android-button">
                <Plus className="h-4 w-4 mr-2" />
                Add Driver
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {vehicles.map((vehicle) => (
                <Card key={vehicle.driver.id} className="vehicle-card">
                  <CardHeader className="text-center">
                    <Avatar className="h-20 w-20 mx-auto mb-4">
                      <AvatarImage src={vehicle.driver.photo || "/placeholder.svg"} />
                      <AvatarFallback className="text-lg">{vehicle.driver.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="bengali-text">{vehicle.driver.name}</CardTitle>
                    <CardDescription className="bengali-text">Vehicle: {vehicle.driver.vehicleNumber}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span className="text-sm bengali-text">{vehicle.driver.mobile}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Home className="h-4 w-4 text-gray-500" />
                      <span className="text-sm bengali-text">{vehicle.driver.home}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span className="text-sm bengali-text">{vehicle.route}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center text-sm text-gray-500">Developed by Abdullah Fahim | Vehicle Tracking System</div>
        </div>
      </footer>
    </div>
  )
}
