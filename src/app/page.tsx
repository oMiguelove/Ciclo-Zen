"use client";

import { useState } from "react";
import { Calendar, Heart, TrendingUp, Bell, User, Settings, Moon, Sun, Droplets, Activity, Baby, Sparkles, Crown, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import CalendarView from "./components/CalendarView";
import SymptomsTracker from "./components/SymptomsTracker";
import InsightsView from "./components/InsightsView";
import WellnessView from "./components/WellnessView";
import ProfileView from "./components/ProfileView";
import PremiumModal from "./components/PremiumModal";

export default function CicloZenApp() {
  const [activeTab, setActiveTab] = useState("calendar");
  const [showPremium, setShowPremium] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [streak, setStreak] = useState(12); // Dias consecutivos de uso

  // Dados simulados do ciclo
  const cycleData = {
    currentDay: 14,
    cycleLength: 28,
    periodLength: 5,
    nextPeriod: "em 14 dias",
    phase: "Ovulação",
    fertility: "Alta",
  };

  return (
    <div className="min-h-screen pb-20 max-w-md mx-auto">
      {/* Header - Mobile Optimized */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-pink-100 sticky top-0 z-50 safe-top">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <div className="bg-gradient-to-br from-pink-400 to-purple-500 p-2 rounded-xl flex-shrink-0">
                <Heart className="w-5 h-5 text-white" fill="white" />
              </div>
              <div className="min-w-0">
                <h1 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent truncate">
                  CicloZen
                </h1>
                <p className="text-[10px] text-gray-500 truncate">Seu ciclo, seu bem-estar</p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Streak Badge */}
              {streak >= 7 && (
                <Badge className="bg-gradient-to-r from-orange-400 to-pink-500 text-white border-0 px-2 py-0.5 text-[9px] flex items-center gap-0.5">
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>{streak}d</span>
                </Badge>
              )}

              {/* Premium Badge */}
              {!isPremium && (
                <Button
                  onClick={() => setShowPremium(true)}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white h-8 px-2.5 text-xs"
                  size="sm"
                >
                  <Crown className="w-3.5 h-3.5 mr-1" />
                  Premium
                </Button>
              )}

              <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 flex-shrink-0">
                <Bell className="w-4 h-4 text-gray-600" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Mobile Optimized */}
      <main className="px-4 py-4 pb-24">
        {/* Status Card */}
        <Card className="mb-4 border-pink-100 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardHeader className="pb-3 px-4 pt-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <CardTitle className="text-base text-gray-800">Fase Atual</CardTitle>
                <CardDescription className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mt-1 truncate">
                  {cycleData.phase}
                </CardDescription>
              </div>
              <div className="bg-gradient-to-br from-pink-400 to-purple-500 p-3 rounded-xl flex-shrink-0">
                <Moon className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-gray-600">Dia do ciclo</span>
                  <span className="font-semibold text-gray-800">{cycleData.currentDay}/{cycleData.cycleLength}</span>
                </div>
                <Progress value={(cycleData.currentDay / cycleData.cycleLength) * 100} className="h-2" />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-pink-50 rounded-lg p-2.5">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Droplets className="w-3.5 h-3.5 text-pink-500 flex-shrink-0" />
                    <span className="text-[10px] text-gray-600 leading-tight">Próxima menstruação</span>
                  </div>
                  <p className="font-semibold text-sm text-gray-800">{cycleData.nextPeriod}</p>
                </div>

                <div className="bg-purple-50 rounded-lg p-2.5">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Activity className="w-3.5 h-3.5 text-purple-500 flex-shrink-0" />
                    <span className="text-[10px] text-gray-600 leading-tight">Fertilidade</span>
                  </div>
                  <p className="font-semibold text-sm text-gray-800">{cycleData.fertility}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs Navigation - Mobile Optimized */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-5 bg-white/80 backdrop-blur-sm border border-pink-100 p-1 h-auto gap-0.5">
            <TabsTrigger 
              value="calendar" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-500 data-[state=active]:text-white flex flex-col gap-0.5 py-2 px-1 rounded-md"
            >
              <Calendar className="w-4 h-4" />
              <span className="text-[10px] leading-tight">Calendário</span>
            </TabsTrigger>
            <TabsTrigger 
              value="symptoms" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-500 data-[state=active]:text-white flex flex-col gap-0.5 py-2 px-1 rounded-md"
            >
              <Heart className="w-4 h-4" />
              <span className="text-[10px] leading-tight">Sintomas</span>
            </TabsTrigger>
            <TabsTrigger 
              value="insights" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-500 data-[state=active]:text-white flex flex-col gap-0.5 py-2 px-1 rounded-md"
            >
              <TrendingUp className="w-4 h-4" />
              <span className="text-[10px] leading-tight">Insights</span>
            </TabsTrigger>
            <TabsTrigger 
              value="wellness" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-500 data-[state=active]:text-white flex flex-col gap-0.5 py-2 px-1 rounded-md"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-[10px] leading-tight">Bem-Estar</span>
            </TabsTrigger>
            <TabsTrigger 
              value="profile" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-500 data-[state=active]:text-white flex flex-col gap-0.5 py-2 px-1 rounded-md"
            >
              <User className="w-4 h-4" />
              <span className="text-[10px] leading-tight">Perfil</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="space-y-4 mt-4">
            <CalendarView isPremium={isPremium} />
          </TabsContent>

          <TabsContent value="symptoms" className="space-y-4 mt-4">
            <SymptomsTracker />
          </TabsContent>

          <TabsContent value="insights" className="space-y-4 mt-4">
            <InsightsView isPremium={isPremium} onUpgrade={() => setShowPremium(true)} />
          </TabsContent>

          <TabsContent value="wellness" className="space-y-4 mt-4">
            <WellnessView isPremium={isPremium} />
          </TabsContent>

          <TabsContent value="profile" className="space-y-4 mt-4">
            <ProfileView isPremium={isPremium} onUpgrade={() => setShowPremium(true)} />
          </TabsContent>
        </Tabs>
      </main>

      {/* Premium Modal */}
      <PremiumModal 
        open={showPremium} 
        onOpenChange={setShowPremium}
        onSubscribe={() => {
          setIsPremium(true);
          setShowPremium(false);
        }}
      />
    </div>
  );
}
