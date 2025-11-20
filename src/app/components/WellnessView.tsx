"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, Apple, Dumbbell, Droplets, Moon, Sun, 
  Heart, Coffee, Salad, Crown, Flame, Wind 
} from "lucide-react";
import { cn } from "@/lib/utils";

interface WellnessViewProps {
  isPremium: boolean;
}

export default function WellnessView({ isPremium }: WellnessViewProps) {
  const currentPhase = "ovulation"; // menstruation, follicular, ovulation, luteal

  const recommendations = {
    menstruation: {
      title: "Fase Menstrual",
      color: "from-pink-400 to-rose-500",
      icon: Droplets,
      foods: [
        { name: "Chocolate amargo", benefit: "Rico em magnésio, alivia cólicas", icon: Coffee },
        { name: "Chá de gengibre", benefit: "Anti-inflamatório natural", icon: Coffee },
        { name: "Folhas verdes", benefit: "Reposição de ferro", icon: Salad },
      ],
      exercises: [
        { name: "Yoga suave", benefit: "Alivia tensão e cólicas", icon: Heart },
        { name: "Caminhada leve", benefit: "Melhora circulação", icon: Dumbbell },
        { name: "Alongamento", benefit: "Relaxa musculatura", icon: Wind },
      ],
      tips: [
        "Mantenha-se hidratada",
        "Descanse quando necessário",
        "Use bolsa de água quente para cólicas",
      ],
    },
    follicular: {
      title: "Fase Folicular",
      color: "from-green-400 to-emerald-500",
      icon: Sun,
      foods: [
        { name: "Ovos", benefit: "Proteína para energia", icon: Apple },
        { name: "Frutas cítricas", benefit: "Vitamina C para imunidade", icon: Apple },
        { name: "Grãos integrais", benefit: "Energia sustentada", icon: Salad },
      ],
      exercises: [
        { name: "Treino HIIT", benefit: "Aproveite a energia alta", icon: Flame },
        { name: "Corrida", benefit: "Resistência cardiovascular", icon: Dumbbell },
        { name: "Musculação", benefit: "Ganho de força", icon: Dumbbell },
      ],
      tips: [
        "Momento ideal para novos desafios",
        "Energia e foco estão em alta",
        "Aproveite para atividades sociais",
      ],
    },
    ovulation: {
      title: "Fase de Ovulação",
      color: "from-purple-400 to-pink-500",
      icon: Flame,
      foods: [
        { name: "Abacate", benefit: "Gorduras saudáveis", icon: Apple },
        { name: "Nozes", benefit: "Ômega-3 para hormônios", icon: Apple },
        { name: "Peixes", benefit: "Proteína e nutrientes", icon: Salad },
      ],
      exercises: [
        { name: "Dança", benefit: "Aproveite a energia criativa", icon: Heart },
        { name: "Treino intenso", benefit: "Pico de performance", icon: Flame },
        { name: "Esportes em grupo", benefit: "Socialização", icon: Dumbbell },
      ],
      tips: [
        "Pico de energia e confiança",
        "Momento ideal para decisões importantes",
        "Fertilidade no máximo",
      ],
    },
    luteal: {
      title: "Fase Lútea",
      color: "from-orange-400 to-amber-500",
      icon: Moon,
      foods: [
        { name: "Banana", benefit: "Potássio para inchaço", icon: Apple },
        { name: "Sementes de abóbora", benefit: "Magnésio para TPM", icon: Apple },
        { name: "Chá de camomila", benefit: "Relaxante natural", icon: Coffee },
      ],
      exercises: [
        { name: "Pilates", benefit: "Fortalecimento suave", icon: Heart },
        { name: "Natação", benefit: "Baixo impacto", icon: Droplets },
        { name: "Meditação", benefit: "Controle de ansiedade", icon: Moon },
      ],
      tips: [
        "Priorize o autocuidado",
        "Evite excesso de cafeína e sal",
        "Durma bem para regular hormônios",
      ],
    },
  };

  const currentRecs = recommendations[currentPhase as keyof typeof recommendations];
  const PhaseIcon = currentRecs.icon;

  return (
    <div className="space-y-4">
      {/* Current Phase Banner */}
      <Card className={cn("border-0 bg-gradient-to-r text-white", currentRecs.color)}>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
              <PhaseIcon className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentRecs.title}</h2>
              <p className="text-white/90 text-sm mt-1">Recomendações personalizadas para você</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Daily Tips */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-gray-800 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-500" />
                Dicas do Dia
              </CardTitle>
              <CardDescription>Baseado na sua fase atual</CardDescription>
            </div>
            {isPremium && (
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                <Crown className="w-3 h-3 mr-1" />
                Premium
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {currentRecs.tips.map((tip, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-purple-50 rounded-xl">
              <Sparkles className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-gray-700">{tip}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Nutrition Recommendations */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800 flex items-center gap-2">
            <Apple className="w-5 h-5 text-green-500" />
            Alimentação Recomendada
          </CardTitle>
          <CardDescription>Alimentos que vão te ajudar agora</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentRecs.foods.map((food, index) => {
            const FoodIcon = food.icon;
            return (
              <div key={index} className="flex items-start gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors">
                <div className="bg-white p-2 rounded-lg">
                  <FoodIcon className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 text-sm">{food.name}</p>
                  <p className="text-xs text-gray-600 mt-1">{food.benefit}</p>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Exercise Recommendations */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800 flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-purple-500" />
            Exercícios Sugeridos
          </CardTitle>
          <CardDescription>Atividades ideais para esta fase</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentRecs.exercises.map((exercise, index) => {
            const ExerciseIcon = exercise.icon;
            return (
              <div key={index} className="flex items-start gap-4 p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors">
                <div className="bg-white p-2 rounded-lg">
                  <ExerciseIcon className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 text-sm">{exercise.name}</p>
                  <p className="text-xs text-gray-600 mt-1">{exercise.benefit}</p>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Hydration Reminder */}
      <Card className="border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="bg-blue-500 p-3 rounded-2xl">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800">Lembre-se de se hidratar!</p>
              <p className="text-sm text-gray-600 mt-1">Meta: 2L de água por dia</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-600">1.2L</p>
              <p className="text-xs text-gray-500">hoje</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sleep Tracker */}
      <Card className="border-indigo-100 bg-gradient-to-br from-indigo-50 to-purple-50">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-500 p-3 rounded-2xl">
              <Moon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800">Qualidade do sono</p>
              <p className="text-sm text-gray-600 mt-1">Essencial para o equilíbrio hormonal</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-indigo-600">7.5h</p>
              <p className="text-xs text-gray-500">ontem</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
