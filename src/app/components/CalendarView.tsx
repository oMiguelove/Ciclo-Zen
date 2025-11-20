"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Droplets, Heart, Baby, Flame, Moon, Sun, Crown } from "lucide-react";
import { cn } from "@/lib/utils";

interface CalendarViewProps {
  isPremium: boolean;
}

export default function CalendarView({ isPremium }: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Dados simulados do ciclo
  const cycleData = {
    periodDays: [5, 6, 7, 8, 9], // Dias do mês com menstruação
    ovulationDay: 19, // Dia da ovulação
    fertileDays: [17, 18, 19, 20, 21], // Janela fértil
    currentDay: 14,
  };

  const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);

  const getDayType = (day: number) => {
    if (cycleData.periodDays.includes(day)) return "period";
    if (day === cycleData.ovulationDay) return "ovulation";
    if (cycleData.fertileDays.includes(day)) return "fertile";
    if (day === cycleData.currentDay) return "today";
    return "normal";
  };

  const getDayStyle = (type: string) => {
    switch (type) {
      case "period":
        return "bg-pink-500 text-white hover:bg-pink-600";
      case "ovulation":
        return "bg-purple-500 text-white hover:bg-purple-600 ring-2 ring-purple-300";
      case "fertile":
        return "bg-purple-100 text-purple-700 hover:bg-purple-200";
      case "today":
        return "bg-gradient-to-br from-pink-400 to-purple-500 text-white ring-2 ring-pink-300";
      default:
        return "bg-white hover:bg-gray-50 text-gray-700";
    }
  };

  const getDayIcon = (type: string) => {
    switch (type) {
      case "period":
        return <Droplets className="w-3 h-3" />;
      case "ovulation":
        return <Flame className="w-3 h-3" />;
      case "fertile":
        return <Heart className="w-3 h-3" />;
      default:
        return null;
    }
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  return (
    <div className="space-y-4">
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-gray-800">Calendário Menstrual</CardTitle>
              <CardDescription>Acompanhe seu ciclo e previsões</CardDescription>
            </div>
            {!isPremium && (
              <Badge variant="outline" className="border-purple-300 text-purple-600">
                <Crown className="w-3 h-3 mr-1" />
                Previsões básicas
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <Button variant="ghost" size="icon" onClick={previousMonth}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <h3 className="text-lg font-semibold text-gray-800">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h3>
            <Button variant="ghost" size="icon" onClick={nextMonth}>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Calendar Grid */}
          <div className="space-y-2">
            {/* Week Days */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
                <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Days */}
            <div className="grid grid-cols-7 gap-2">
              {/* Empty cells for days before month starts */}
              {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                <div key={`empty-${index}`} className="aspect-square" />
              ))}

              {/* Actual days */}
              {Array.from({ length: daysInMonth }).map((_, index) => {
                const day = index + 1;
                const dayType = getDayType(day);
                const dayStyle = getDayStyle(dayType);
                const dayIcon = getDayIcon(dayType);

                return (
                  <button
                    key={day}
                    className={cn(
                      "aspect-square rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-200 shadow-sm",
                      dayStyle
                    )}
                  >
                    <span className="text-sm font-medium">{day}</span>
                    {dayIcon}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-6 pt-6 border-t border-pink-100">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Legenda</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-pink-500 flex items-center justify-center">
                  <Droplets className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs text-gray-600">Menstruação</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500 flex items-center justify-center">
                  <Flame className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs text-gray-600">Ovulação</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Heart className="w-4 h-4 text-purple-600" />
                </div>
                <span className="text-xs text-gray-600">Período fértil</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-400 to-purple-500" />
                <span className="text-xs text-gray-600">Hoje</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-6 pt-6 border-t border-pink-100">
            <div className="grid grid-cols-2 gap-3">
              <Button className="bg-pink-500 hover:bg-pink-600 text-white">
                <Droplets className="w-4 h-4 mr-2" />
                Registrar período
              </Button>
              <Button variant="outline" className="border-purple-300 text-purple-600 hover:bg-purple-50">
                <Baby className="w-4 h-4 mr-2" />
                Modo gravidez
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Predictions Card (Premium) */}
      {isPremium && (
        <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-purple-600" />
              <CardTitle className="text-gray-800">Previsões com IA</CardTitle>
            </div>
            <CardDescription>Análise inteligente do seu ciclo</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-white/60 rounded-xl p-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Próxima menstruação:</span> Prevista para 28 de janeiro (em 14 dias)
              </p>
            </div>
            <div className="bg-white/60 rounded-xl p-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Janela fértil:</span> 17 a 21 de janeiro
              </p>
            </div>
            <div className="bg-white/60 rounded-xl p-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Padrão detectado:</span> Seu ciclo tem sido regular (28 dias) nos últimos 3 meses
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
