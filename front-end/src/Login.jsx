import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from './context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Brain } from 'lucide-react';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSuccess = async (credentialResponse) => {
        const result = await login(credentialResponse);
        if (result.success) {
            navigate('/appcontent');
        } else {
            setError(result.error);
        }
    };

    const handleError = () => {
        setError('Google Login Failed. Please try again.');
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
                <div className="text-center">
                    <Brain className="mx-auto h-12 w-12 text-blue-600" />
                    <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                        Sign in to your account
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Secure access to Alzheimer's Disease Prediction System
                    </p>
                </div>
                
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4">
                        <p className="text-red-700">{error}</p>
                    </div>
                )}

                <div className="mt-8 space-y-6">
                    <div className="flex justify-center">
                        <GoogleLogin
                            onSuccess={handleSuccess}
                            onError={handleError}
                            useOneTap={true}
                            theme="filled_blue"
                            shape="pill"
                        />
                    </div>
                    
                    <div className="text-sm text-center text-gray-500 mt-4">
                        By signing in, you agree to our Terms of Service and Privacy Policy. Your data is stored securely and isolated to your account.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
