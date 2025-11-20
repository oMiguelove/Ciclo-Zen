"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { 
  Smile, Frown, Meh, Heart, Droplets, Moon, Utensils, 
  Activity, Thermometer, Wind, Zap, Coffee, Plus, Check 
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function SymptomsTracker() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [flowIntensity, setFlowIntensity] = useState([2]);
  const [painLevel, setPainLevel] = useState([1]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const moods = [
    { id: "happy", label: "Feliz", icon: Smile, color: "text-green-500", bg: "bg-green-50" },
    { id: "neutral", label: "Normal", icon: Meh, color: "text-yellow-500", bg: "bg-yellow-50" },
    { id: "sad", label: "Triste", icon: Frown, color: "text-blue-500", bg: "bg-blue-50" },
    { id: "anxious", label: "Ansiosa", icon: Zap, color: "text-purple-500", bg: "bg-purple-50" },
  ];

  const symptoms = [
    { id: "cramps", label: "Cólicas", icon: Activity },
    { id: "headache", label: "Dor de cabeça", icon: Thermometer },
    { id: "bloating", label: "Inchaço", icon: Wind },
    { id: "fatigue", label: "Cansaço", icon: Coffee },
    { id: "breast-pain", label: "Dor nos seios", icon: Heart },
    { id: "acne", label: "Acne", icon: Droplets },
  ];

  const toggleSymptom = (symptomId: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptomId)
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  return (
    <div className="space-y-4">
      {/* Mood Tracker */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800">Como você está se sentindo?</CardTitle>
          <CardDescription>Registre seu humor hoje</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {moods.map((mood) => {
              const Icon = mood.icon;
              const isSelected = selectedMood === mood.id;
              
              return (
                <button
                  key={mood.id}
                  onClick={() => setSelectedMood(mood.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-200",
                    isSelected
                      ? "bg-gradient-to-br from-pink-400 to-purple-500 text-white shadow-lg scale-105"
                      : `${mood.bg} hover:scale-105`
                  )}
                >
                  <Icon className={cn("w-8 h-8", isSelected ? "text-white" : mood.color)} />
                  <span className={cn("text-sm font-medium", isSelected ? "text-white" : "text-gray-700")}>
                    {mood.label}
                  </span>
                  {isSelected && <Check className="w-4 h-4" />}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Flow Intensity */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800 flex items-center gap-2">
            <Droplets className="w-5 h-5 text-pink-500" />
            Intensidade do fluxo
          </CardTitle>
          <CardDescription>Arraste para ajustar</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider
            value={flowIntensity}
            onValueChange={setFlowIntensity}
            max={4}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>Leve</span>
            <span>Moderado</span>
            <span>Intenso</span>
          </div>
          <div className="bg-pink-50 rounded-xl p-3 text-center">
            <p className="text-sm font-medium text-gray-700">
              Fluxo: <span className="text-pink-600">
                {flowIntensity[0] === 0 ? "Ausente" : 
                 flowIntensity[0] === 1 ? "Leve" :
                 flowIntensity[0] === 2 ? "Moderado" :
                 flowIntensity[0] === 3 ? "Intenso" : "Muito intenso"}
              </span>
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Pain Level */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-purple-500" />
            Nível de dor
          </CardTitle>
          <CardDescription>Cólicas e desconfortos</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider
            value={painLevel}
            onValueChange={setPainLevel}
            max={5}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>Sem dor</span>
            <span>Leve</span>
            <span>Moderada</span>
            <span>Forte</span>
          </div>
          <div className="bg-purple-50 rounded-xl p-3 text-center">
            <p className="text-sm font-medium text-gray-700">
              Dor: <span className="text-purple-600">
                {painLevel[0] === 0 ? "Nenhuma" :
                 painLevel[0] === 1 ? "Muito leve" :
                 painLevel[0] === 2 ? "Leve" :
                 painLevel[0] === 3 ? "Moderada" :
                 painLevel[0] === 4 ? "Forte" : "Muito forte"}
              </span>
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Symptoms */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800">Sintomas</CardTitle>
          <CardDescription>Selecione os sintomas que você está sentindo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {symptoms.map((symptom) => {
              const Icon = symptom.icon;
              const isSelected = selectedSymptoms.includes(symptom.id);
              
              return (
                <button
                  key={symptom.id}
                  onClick={() => toggleSymptom(symptom.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-200 border-2",
                    isSelected
                      ? "bg-gradient-to-br from-pink-400 to-purple-500 text-white border-purple-400 shadow-lg"
                      : "bg-white border-gray-200 hover:border-pink-300 hover:bg-pink-50"
                  )}
                >
                  <Icon className={cn("w-6 h-6", isSelected ? "text-white" : "text-gray-600")} />
                  <span className={cn("text-xs font-medium text-center", isSelected ? "text-white" : "text-gray-700")}>
                    {symptom.label}
                  </span>
                  {isSelected && (
                    <div className="absolute top-2 right-2">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white h-12 text-base">
        <Check className="w-5 h-5 mr-2" />
        Salvar registro de hoje
      </Button>
    </div>
  );
}
