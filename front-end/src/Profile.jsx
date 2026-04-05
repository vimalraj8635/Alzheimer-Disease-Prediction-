import React, { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Home,
  Edit,
  Save,
  X,
  Upload,
  Printer,
  Share2,
  Globe,
  MapPin,
  ClipboardList,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useAuth } from './context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || "Vishva Kamalesh",
    age: 22,
    email: user?.email || "vishva@example.com",
    phone: "9876543210",
    gender: "Male",
    address: "Chennai, India",
    occupation: "Student",
    emergencyContact: "1234567890",
    bloodGroup: "O+",
    medicalHistory: "No major illnesses",
    nationality: "Indian",
    city: "Chennai",
    pincode: "600001",
    hobbies: "Reading, Coding",
    image: user?.picture || "/default-avatar.png",
  });

  const [tempProfile, setTempProfile] = useState({ ...profile });
  const profileRef = useRef();
  const fileInputRef = useRef(null);

  const handlePrint = useReactToPrint({
    content: () => profileRef.current,
    documentTitle: `${profile.name}_Profile`,
  });

  const handleEditToggle = () => {
    setEditMode(!editMode);
    setTempProfile({ ...profile });
  };

  const handleChange = (field, value) => {
    setTempProfile({ ...tempProfile, [field]: value });
  };

  const handleSave = () => {
    setProfile({ ...tempProfile });
    setEditMode(false);
  };

  const handleImageChange = (e) => {
    const reader = new FileReader();
    reader.onload = () => {
      setProfile({ ...profile, image: reader.result });
    };
    if (e.target.files[0]) reader.readAsDataURL(e.target.files[0]);
  };

  const shareProfile = () => {
    const shareData = {
      title: "User Profile",
      text: "Check out this profile:",
      url: window.location.href,
    };
    if (navigator.share) {
      navigator.share(shareData).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Profile URL copied to clipboard!");
    }
  };

  const profileFields = [
    ["name", "Name", <User />],
    ["age", "Age", <Calendar />],
    ["email", "Email", <Mail />],
    ["phone", "Phone", <Phone />],
    ["gender", "Gender", <User />],
    ["address", "Address", <Home />],
    ["occupation", "Occupation", <ClipboardList />],
    ["emergencyContact", "Emergency Contact", <Phone />],
    ["bloodGroup", "Blood Group", <User />],
    ["medicalHistory", "Medical History", <User />],
    ["nationality", "Nationality", <Globe />],
    ["city", "City", <MapPin />],
    ["pincode", "Pincode", <MapPin />],
    ["hobbies", "Hobbies", <ClipboardList />],
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-xl p-6 transition-all duration-300 hover:shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">User Profile</h2>
          <div className="flex gap-2">
            <button onClick={handlePrint}>
              <Printer className="text-purple-500 hover:scale-110 transition" />
            </button>
            <button onClick={shareProfile}>
              <Share2 className="text-orange-500 hover:scale-110 transition" />
            </button>
            {editMode ? (
              <>
                <button onClick={handleSave}>
                  <Save className="text-green-500 hover:scale-110 transition" />
                </button>
                <button onClick={handleEditToggle}>
                  <X className="text-red-500 hover:scale-110 transition" />
                </button>
              </>
            ) : (
              <button onClick={handleEditToggle}>
                <Edit className="text-blue-500 hover:scale-110 transition" />
              </button>
            )}
          </div>
        </div>

        <div ref={profileRef} className="mt-6 print:bg-white print:p-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="relative group cursor-pointer">
              <img
                src={profile.image}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-gray-200 transition-all hover:scale-105"
              />
              {editMode && (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                  <div
                    onClick={() => fileInputRef.current.click()}
                    className="absolute bottom-0 right-0 bg-gray-800 p-2 rounded-full cursor-pointer"
                  >
                    <Upload className="text-white w-5 h-5" />
                  </div>
                </>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {profileFields.map(([field, label, icon]) => (
                <FieldRenderer
                  key={field}
                  field={field}
                  label={label}
                  icon={icon}
                  profile={profile}
                  tempProfile={tempProfile}
                  editMode={editMode}
                  handleChange={handleChange}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <QRCodeSVG value={JSON.stringify(profile)} className="mx-auto" size={128} />
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldRenderer({ field, label, icon, profile, tempProfile, editMode, handleChange }) {
  return (
    <div className="flex items-center gap-3 bg-gray-100 p-3 rounded-xl">
      <div className="text-gray-600">{icon}</div>
      <div className="flex-1">
        <label className="text-sm text-gray-500">{label}</label>
        {editMode ? (
          <input
            type="text"
            value={tempProfile[field] || ""}
            onChange={(e) => handleChange(field, e.target.value)}
            className="w-full bg-white mt-1 p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        ) : (
          <p className="text-gray-800 font-medium mt-1">{profile[field]}</p>
        )}
      </div>
    </div>
  );
}
