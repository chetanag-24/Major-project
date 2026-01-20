import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { BookOpen, Plus, LogOut } from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: 'input' | 'dashboard') => void;
  onLogout: () => void;
}

export default function Dashboard({ onNavigate, onLogout }: DashboardProps) {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">LitGenius AI</h1>
          </div>

          <Button variant="outline" onClick={onLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 py-16">

        {/* Welcome */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back!
          </h2>
          <p className="text-gray-600">
            Start a new literature review
          </p>
        </div>

        {/* ✅ SINGLE CARD ONLY */}
        <Card
          onClick={() => onNavigate('input')}
          className="cursor-pointer max-w-sm rounded-2xl border border-gray-200 hover:shadow-md transition-shadow"
        >
          <CardContent className="p-8">
            <div className="mb-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-blue-100">
                <Plus className="h-7 w-7 text-blue-600" />
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              New Survey
            </h3>
            <p className="text-sm text-gray-500">
              Start a new literature review
            </p>
          </CardContent>
        </Card>

      </main>
    </div>
  );
}
