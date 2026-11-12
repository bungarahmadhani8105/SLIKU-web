import React from 'react';
// Mengimpor komponen-komponen step registrasi yang sudah kamu buat
import RegisterHeader from '@/modules/auth/US-01-Registrasi/RegisterHeader';
import Step1ChooseMethod from '@/modules/auth/US-01-Registrasi/Step1ChooseMethod';
import StepIndicator from '@/modules/auth/US-01-Registrasi/StepIndicator';

export default function Page() {
    return (
        <main className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6">
                <RegisterHeader />
                <StepIndicator />
                <Step1ChooseMethod />
            </div>
        </main>
    );
}