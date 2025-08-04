// Configuration
const CONFIG = {
  GOOGLE_SHEET_ID: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms", // Replace with your actual sheet ID
  GOOGLE_SERVICE_ACCOUNT_EMAIL: "vehicle-tracker-service@abdullah-fahim-462013.iam.gserviceaccount.com",
  GOOGLE_PRIVATE_KEY: `-----BEGIN PRIVATE KEY-----
MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDoB9NQc4cXGf57
0JRjmqDSx50r+1jbAS+2EAzlEYRFEbY38yJeCZ02t+drO+gSA7ioHLEU8tbgALbp
zDqWbCITZbbPdH7YKeFlq+0omWlURtcRFuINmzKhRpafQb/dBeb7883ucjDM4ZLr
BDZbjCNH3bgSye/dpdn51rPH+5pwuk/3BNIcldPrAj/MMXKV2OT0jKbKQBiBSYQI
VeTl1H1+hokwlyngGmNcJLyRApVL393vP00G8r3Axu55appz/2K7dgBS/O71vX2y
u4E5yM0o4KOIshX6QHHCtj1iVDkHGMm8Tt+b01sb2/UE08amoKjS5TeWCSHS7NcZ
HYigTQYlAgMBAAECggEAc63PFul5/LT7cHwlNuFU87EMNWy6uHkHcePfoeaRRKQX
bh570FlHtYuLRyWXRj/vtHSVfoWxRf1lM/uba/oeJQCNWzFPufJrSraj5p1Ra3Bj
8cOwUKtC2y/nkR+FCarTJWLAFPR+Su7dQekYNp0Py9kI1+kwepcgrNPzTq0sKq1t
ciSg+GBnBrQS3lQJL3568IHhlr0xeoxRiUFcigH+5mUsU/tHYWAr9wQr5AEa9wuS
/G5KCegppE1aXl7UDmbflKdsdGvga8omKqtRWdob2K68hVkNHHFS4N9EsIDMI+YF
RFruKy17/8CpsoRO467oiI1Awy0RZGyh43MOf3LMowKBgQD5dNqe9C2BhogVOFCI
GviJAh88EkamBCOk3dvi44bQ354+sksmXqTi4dBsJgz1S/3CvPvptifmjJs28nKK
CXJaXLhmKpMU6igWRLeFlIUz220sBJfmJPDUAqtCnR/t/iejAhOdpWevHOyBiTRH
JypIMHudcosbMoiIi8k/a8I9NwKBgQDuHfQQ9yc2hK++/aUxXCVXAc4g7UE4CoOl
Oo4VPcOAy8VEMFU9mAkQvXWaLhCtCDQruHPoMoETpd2qj/NNC9pCa4sLnXyfN9Hs
MmX/+B3ZCOu04TzNeLRgf237vWCKale9IoXb/evnUEEp6PIyvc/QOuGYGSC2mVMK
La/I3MdlgwKBgBZ/0qQZk+0lzCpVzPWpsRbyaQzK/TJGF0zsccOyD9vQ/33aKOsK
CEcqZNkMSYjqVLX2w6XdtxWVQv6euXP3zCeYS01zs5ZkVD9F7WOP9L+rn9ojg+vP
EyWcJAQ7FcEqdjq+mjRS0do6ep5oWJ2+S5L9RHj79s36LdRa/0jIGFnbAoGAYHBz
PDfNgvAkedcjA6XNXbrWcFGHG5pujQn1J7c3Kj/damuk6mhcK5KAQeysRlhPQPHY
x89Epd+EsqLQqIDHaiVCUHb9VUL3W5Fh7FTiSdeqFz0uMg3UCE00D0Q5CHZfiLOl
wV7LH4lKix3UkiZ8N1rRqZdrv2jD0BiG3HRGsd8CgYEA1fDNQtputLEcPOfBmw78
a+T2V6PVNdv5mllw/WcwmZZZD4buBYD2/fHldFNYJt3K3RFHUGui0GBQnffS5YTd
CA/5pkfG+UcYcE01Y/MlI3ff+FsZZTY2dfJUg0fwiphBGEoOm9ZVbfRVUeC0boa6
WBSahk9beLtNYT5+gw2X3fs=
-----END PRIVATE KEY-----`,
  NEON_CONNECTION_STRING:
    "postgresql://neondb_owner:npg_nywxG6WFv7oS@ep-super-tree-ad5fd8am-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
}

// Global variables
let currentUser = null
let vehicles = []
let drivers = []
let deferredPrompt

// Sample data
const sampleVehicles = [
  {
    id: "1",
    number: "ঢাকা-মেট্রো-গ-১২-৩৪৫৬",
    route: "বান্দেরহাট থেকে দত্তবাড়ি রোড",
    scheduledTime: "08:30",
    status: "running",
    driverId: "1",
  },
  {
    id: "2",
    number: "ঢাকা-মেট্রো-খ-৯৮-৭৬৫৪",
    route: "দত্তবাড়ি রোড থেকে বান্দেরহাট",
    scheduledTime: "09:15",
    status: "scheduled",
    driverId: "2",
  },
  {
    id: "3",
    number: "ঢাকা-মেট্রো-ঘ-৫৫-৮৮৯৯",
    route: "মিরপুর থেকে মতিঝিল",
    scheduledTime: "07:45",
    status: "completed",
    driverId: "3",
  },
  {
    id: "4",
    number: "ঢাকা-মেট্রো-চ-৭১-১১২২",
    route: "উত্তরা থেকে সদরঘাট",
    scheduledTime: "10:00",
    status: "delayed",
    driverId: "4",
  },
]

const sampleDrivers = [
  {
    id: "1",
    name: "মোহাম্মদ রহিম",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    mobile: "+৮৮০১৭১২৩৪৫৬৭৮",
    home: "মিরপুর, ঢাকা",
    vehicleNumber: "ঢাকা-মেট্রো-গ-১২-৩৪৫৬",
  },
  {
    id: "2",
    name: "আব্দুল করিম",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    mobile: "+৮৮০১৮১২৩৪৫৬৭৮",
    home: "উত্তরা, ঢাকা",
    vehicleNumber: "ঢাকা-মেট্রো-খ-৯৮-৭৬৫৪",
  },
  {
    id: "3",
    name: "মোহাম্মদ আলী",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    mobile: "+৮৮০১৯১২৩৪৫৬৭৮",
    home: "গুলশান, ঢাকা",
    vehicleNumber: "ঢাকা-মেট্রো-ঘ-৫৫-৮৮৯৯",
  },
  {
    id: "4",
    name: "আব্দুর রহমান",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face",
    mobile: "+৮৮০১৬১২৩৪৫৬৭৮",
    home: "ধানমন্ডি, ঢাকা",
    vehicleNumber: "ঢাকা-মেট্রো-চ-৭১-১১২২",
  },
]

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
})

async function initializeApp() {
  // Show loading screen
  showLoadingScreen()

  // Simulate loading time
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // Check if user is registered
  const savedUser = localStorage.getItem("vehicleTrackingUser")
  if (savedUser) {
    currentUser = JSON.parse(savedUser)
    showMainApp()
  } else {
    showRegistrationScreen()
  }

  // Initialize data
  vehicles = [...sampleVehicles]
  drivers = [...sampleDrivers]

  // Setup event listeners
  setupEventListeners()

  // Setup PWA
  setupPWA()

  // Update time
  updateCurrentTime()
  setInterval(updateCurrentTime, 60000)

  hideLoadingScreen()
}

function showLoadingScreen() {
  document.getElementById("loadingScreen").classList.remove("hidden")
}

function hideLoadingScreen() {
  const loadingScreen = document.getElementById("loadingScreen")
  loadingScreen.classList.add("fade-out")
  setTimeout(() => {
    loadingScreen.classList.add("hidden")
  }, 500)
}

function showRegistrationScreen() {
  document.getElementById("registrationScreen").classList.remove("hidden")
  document.getElementById("mainApp").classList.add("hidden")
}

function showMainApp() {
  document.getElementById("registrationScreen").classList.add("hidden")
  document.getElementById("mainApp").classList.remove("hidden")

  if (currentUser) {
    document.getElementById("userWelcome").textContent = `Welcome, ${currentUser.firstName}!`
  }

  renderVehicles()
  renderDrivers()
}

function setupEventListeners() {
  // Registration form
  const registrationForm = document.getElementById("registrationForm")
  if (registrationForm) {
    registrationForm.addEventListener("submit", handleRegistration)
  }

  // Tab switching
  const tabTriggers = document.querySelectorAll(".tab-trigger")
  tabTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const tabName = trigger.getAttribute("data-tab")
      switchTab(tabName)
    })
  })

  // PWA install
  const installBtn = document.getElementById("installBtn")
  const dismissInstall = document.getElementById("dismissInstall")

  if (installBtn) {
    installBtn.addEventListener("click", installPWA)
  }

  if (dismissInstall) {
    dismissInstall.addEventListener("click", () => {
      document.getElementById("installPrompt").classList.add("hidden")
    })
  }
}

async function handleRegistration(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const userData = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    mobile: formData.get("mobile"),
  }

  // Show loading state
  const submitBtn = e.target.querySelector('button[type="submit"]')
  const btnText = submitBtn.querySelector(".btn-text")
  const btnLoading = submitBtn.querySelector(".btn-loading")

  btnText.classList.add("hidden")
  btnLoading.classList.remove("hidden")
  submitBtn.disabled = true

  try {
    // Save to localStorage
    localStorage.setItem("vehicleTrackingUser", JSON.stringify(userData))
    currentUser = userData

    // Send to Google Sheets
    await sendToGoogleSheets(userData)

    // Show success message
    showToast("Registration Successful!", `Welcome ${userData.firstName}! Your details have been saved.`, "success")

    // Switch to main app
    setTimeout(() => {
      showMainApp()
    }, 1500)
  } catch (error) {
    console.error("Registration error:", error)
    showToast("Registration Completed", `Welcome ${userData.firstName}! (Data saved locally)`, "success")

    setTimeout(() => {
      showMainApp()
    }, 1500)
  } finally {
    // Reset button state
    btnText.classList.remove("hidden")
    btnLoading.classList.add("hidden")
    submitBtn.disabled = false
  }
}

async function sendToGoogleSheets(userData) {
  try {
    // Create JWT token for Google API authentication
    const now = Math.floor(Date.now() / 1000)

    const header = {
      alg: "RS256",
      typ: "JWT",
    }

    const payload = {
      iss: CONFIG.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    }

    // For client-side implementation, we'll use a simplified approach
    // In a real production app, this should be done server-side for security

    console.log("Sending user data to Google Sheets:", userData)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In a real implementation, you would make the actual API call here
    // This is a placeholder for the Google Sheets integration

    return { success: true }
  } catch (error) {
    console.error("Error sending to Google Sheets:", error)
    throw error
  }
}

function switchTab(tabName) {
  // Update tab triggers
  document.querySelectorAll(".tab-trigger").forEach((trigger) => {
    trigger.classList.remove("active")
  })
  document.querySelector(`[data-tab="${tabName}"]`).classList.add("active")

  // Update tab content
  document.querySelectorAll(".tab-content").forEach((content) => {
    content.classList.remove("active")
  })
  document.getElementById(`${tabName}Tab`).classList.add("active")
}

function renderVehicles() {
  const vehiclesGrid = document.getElementById("vehiclesGrid")
  if (!vehiclesGrid) return

  vehiclesGrid.innerHTML = vehicles
    .map((vehicle) => {
      const driver = drivers.find((d) => d.id === vehicle.driverId)
      return createVehicleCard(vehicle, driver)
    })
    .join("")
}

function createVehicleCard(vehicle, driver) {
  const statusText = getStatusText(vehicle.status)
  const statusClass = `status-${vehicle.status}`

  return `
        <div class="vehicle-card">
            <div class="vehicle-header">
                <div>
                    <div class="vehicle-number bengali-text">${vehicle.number}</div>
                    <div class="vehicle-route bengali-text">${vehicle.route}</div>
                </div>
                <div class="status-badge ${statusClass}">${statusText}</div>
            </div>
            
            <div class="vehicle-info">
                <i class="fas fa-clock"></i>
                <span>Scheduled: ${vehicle.scheduledTime}</span>
            </div>
            
            ${
              driver
                ? `
                <div class="driver-info">
                    <div class="driver-avatar">
                        ${driver.photo ? `<img src="${driver.photo}" alt="${driver.name}">` : driver.name.charAt(0)}
                    </div>
                    <div class="driver-details">
                        <div class="driver-name bengali-text">${driver.name}</div>
                        <div class="driver-mobile bengali-text">${driver.mobile}</div>
                    </div>
                </div>
            `
                : ""
            }
        </div>
    `
}

function renderDrivers() {
  const driversGrid = document.getElementById("driversGrid")
  if (!driversGrid) return

  driversGrid.innerHTML = drivers.map((driver) => createDriverCard(driver)).join("")
}

function createDriverCard(driver) {
  return `
        <div class="driver-card">
            <div class="driver-card-avatar">
                ${driver.photo ? `<img src="${driver.photo}" alt="${driver.name}">` : driver.name.charAt(0)}
            </div>
            <div class="driver-card-name bengali-text">${driver.name}</div>
            <div class="driver-card-vehicle bengali-text">Vehicle: ${driver.vehicleNumber}</div>
            
            <div class="driver-card-info">
                <div class="driver-info-item">
                    <i class="fas fa-phone"></i>
                    <span class="bengali-text">${driver.mobile}</span>
                </div>
                <div class="driver-info-item">
                    <i class="fas fa-home"></i>
                    <span class="bengali-text">${driver.home}</span>
                </div>
                <div class="driver-info-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span class="bengali-text">${getVehicleRoute(driver.vehicleNumber)}</span>
                </div>
            </div>
        </div>
    `
}

function getVehicleRoute(vehicleNumber) {
  const vehicle = vehicles.find((v) => v.number === vehicleNumber)
  return vehicle ? vehicle.route : "No route assigned"
}

function getStatusText(status) {
  const statusMap = {
    running: "চলমান",
    scheduled: "নির্ধারিত",
    delayed: "বিলম্বিত",
    completed: "সম্পন্ন",
  }
  return statusMap[status] || "অজানা"
}

function updateCurrentTime() {
  const now = new Date()
  const timeString = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })

  const currentTimeElement = document.getElementById("currentTime")
  if (currentTimeElement) {
    currentTimeElement.textContent = timeString
  }
}

function showToast(title, message, type = "success") {
  const toast = document.getElementById("toast")
  const toastIcon = toast.querySelector(".toast-icon")
  const toastText = toast.querySelector(".toast-text")

  // Set icon based on type
  if (type === "success") {
    toastIcon.className = "toast-icon fas fa-check-circle"
    toast.className = "toast success"
  } else if (type === "error") {
    toastIcon.className = "toast-icon fas fa-exclamation-circle"
    toast.className = "toast error"
  } else {
    toastIcon.className = "toast-icon fas fa-info-circle"
    toast.className = "toast"
  }

  toastText.innerHTML = `<strong>${title}</strong><br>${message}`

  toast.classList.remove("hidden")

  setTimeout(() => {
    toast.classList.add("hidden")
  }, 5000)
}

function setupPWA() {
  // Register service worker
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("sw.js")
      .then((registration) => {
        console.log("SW registered: ", registration)
      })
      .catch((registrationError) => {
        console.log("SW registration failed: ", registrationError)
      })
  }

  // Handle install prompt
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault()
    deferredPrompt = e

    // Show install prompt after a delay
    setTimeout(() => {
      document.getElementById("installPrompt").classList.remove("hidden")
    }, 5000)
  })

  // Handle app installed
  window.addEventListener("appinstalled", () => {
    console.log("PWA was installed")
    document.getElementById("installPrompt").classList.add("hidden")
    showToast("App Installed", "Vehicle Tracker has been installed successfully!", "success")
  })
}

function installPWA() {
  if (deferredPrompt) {
    deferredPrompt.prompt()
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === "accepted") {
        console.log("User accepted the install prompt")
      } else {
        console.log("User dismissed the install prompt")
      }
      deferredPrompt = null
    })
  }

  document.getElementById("installPrompt").classList.add("hidden")
}

function showAddVehicleModal() {
  showToast("Feature Coming Soon", "Add Vehicle functionality will be available soon!", "info")
}

function showAddDriverModal() {
  showToast("Feature Coming Soon", "Add Driver functionality will be available soon!", "info")
}

// Update vehicle status based on time
function updateVehicleStatuses() {
  const now = new Date()
  const currentTime = now.getHours() * 60 + now.getMinutes()

  vehicles.forEach((vehicle) => {
    const [hours, minutes] = vehicle.scheduledTime.split(":").map(Number)
    const scheduledTime = hours * 60 + minutes

    if (vehicle.status === "scheduled" && currentTime >= scheduledTime) {
      vehicle.status = "running"
    } else if (vehicle.status === "running" && currentTime >= scheduledTime + 60) {
      // Mark as completed after 1 hour
      vehicle.status = "completed"
    }
  })

  renderVehicles()
}

// Update statuses every minute
setInterval(updateVehicleStatuses, 60000)
