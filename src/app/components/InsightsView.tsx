"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, TrendingDown, Calendar, Heart, Activity, 
  Moon, Crown, Lock, BarChart3, Download 
} from "lucide-react";
import { cn } from "@/lib/utils";

interface InsightsViewProps {
  isPremium: boolean;
  onUpgrade: () => void;
}

export default function InsightsView({ isPremium, onUpgrade }: InsightsViewProps) {
  const cycleStats = {
    averageLength: 28,
    regularityScore: 85,
    symptomTrend: "improving",
    moodPattern: "stable",
  };

  const monthlyData = [
    { month: "Out", cycleLength: 29, symptoms: 3 },
    { month: "Nov", cycleLength: 28, symptoms: 2 },
    { month: "Dez", cycleLength: 27, symptoms: 2 },
    { month: "Jan", cycleLength: 28, symptoms: 1 },
  ];

  return (
    <div className="space-y-4">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center gap-2">
              <Calendar className="w-8 h-8 text-pink-500" />
              <p className="text-2xl font-bold text-gray-800">{cycleStats.averageLength}</p>
              <p className="text-xs text-gray-600">Duração média</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center gap-2">
              <Activity className="w-8 h-8 text-purple-500" />
              <p className="text-2xl font-bold text-gray-800">{cycleStats.regularityScore}%</p>
              <p className="text-xs text-gray-600">Regularidade</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center gap-2">
              <TrendingDown className="w-8 h-8 text-green-500" />
              <p className="text-2xl font-bold text-gray-800">-40%</p>
              <p className="text-xs text-gray-600">Sintomas</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center gap-2">
              <Heart className="w-8 h-8 text-pink-500" />
              <p className="text-2xl font-bold text-gray-800">Estável</p>
              <p className="text-xs text-gray-600">Humor</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cycle Regularity */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800">Regularidade do Ciclo</CardTitle>
          <CardDescription>Baseado nos últimos 3 meses</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Score de regularidade</span>
              <span className="font-semibold text-gray-800">{cycleStats.regularityScore}%</span>
            </div>
            <Progress value={cycleStats.regularityScore} className="h-3" />
          </div>
          <div className="bg-green-50 rounded-xl p-4">
            <p className="text-sm text-gray-700">
              <span className="font-semibold text-green-700">Excelente!</span> Seu ciclo tem sido muito regular. Continue acompanhando para manter esse padrão.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Trends */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800">Tendências Mensais</CardTitle>
          <CardDescription>Duração do ciclo e sintomas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {monthlyData.map((data, index) => (
              <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                <div className="w-12 text-center">
                  <p className="text-sm font-semibold text-gray-800">{data.month}</p>
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Ciclo: {data.cycleLength} dias</span>
                    <span>{data.symptoms} sintomas</span>
                  </div>
                  <Progress value={(data.cycleLength / 35) * 100} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Premium Insights */}
      {isPremium ? (
        <>
          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-purple-600" />
                <CardTitle className="text-gray-800">Análise Avançada com IA</CardTitle>
              </div>
              <CardDescription>Insights personalizados para você</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-white/60 rounded-xl p-4 space-y-2">
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Padrão de melhora detectado</p>
                    <p className="text-xs text-gray-600 mt-1">
                      Seus sintomas de TPM reduziram 40% nos últimos 2 meses. Isso pode estar relacionado às suas mudanças de hábitos.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white/60 rounded-xl p-4 space-y-2">
                <div className="flex items-start gap-3">
                  <Moon className="w-5 h-5 text-purple-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Fase lútea estável</p>
                    <p className="text-xs text-gray-600 mt-1">
                      Sua fase lútea tem duração consistente de 14 dias, indicando boa saúde hormonal.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white/60 rounded-xl p-4 space-y-2">
                <div className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-pink-500 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Recomendação personalizada</p>
                    <p className="text-xs text-gray-600 mt-1">
                      Baseado no seu histórico, recomendamos aumentar a ingestão de magnésio 3 dias antes da menstruação para reduzir cólicas.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white h-12">
            <Download className="w-5 h-5 mr-2" />
            Exportar relatório em PDF
          </Button>
        </>
      ) : (
        <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 relative overflow-hidden">
          <div className="absolute inset-0 bg-white/40 backdrop-blur-sm z-10 flex items-center justify-center">
            <div className="text-center space-y-4 p-6">
              <Lock className="w-12 h-12 text-purple-600 mx-auto" />
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Desbloqueie Insights Avançados</h3>
                <p className="text-sm text-gray-600 mt-2">
                  Tenha acesso a análises com IA, relatórios personalizados e muito mais
                </p>
              </div>
              <Button 
                onClick={onUpgrade}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
              >
                <Crown className="w-4 h-4 mr-2" />
                Assinar Premium
              </Button>
            </div>
          </div>
          <CardHeader>
            <CardTitle className="text-gray-800">Análise Avançada com IA</CardTitle>
            <CardDescription>Insights personalizados para você</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 opacity-30">
            <div className="bg-white/60 rounded-xl p-4 h-20" />
            <div className="bg-white/60 rounded-xl p-4 h-20" />
            <div className="bg-white/60 rounded-xl p-4 h-20" />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
