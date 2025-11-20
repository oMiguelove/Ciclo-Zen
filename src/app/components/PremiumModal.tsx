"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Crown, Check, Sparkles, TrendingUp, Download, 
  Bell, Heart, Calendar, Lock, Zap 
} from "lucide-react";

interface PremiumModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubscribe: () => void;
}

export default function PremiumModal({ open, onOpenChange, onSubscribe }: PremiumModalProps) {
  const features = [
    {
      icon: Sparkles,
      title: "Previsões com IA",
      description: "Algoritmos inteligentes analisam seu histórico para previsões mais precisas",
    },
    {
      icon: TrendingUp,
      title: "Relatórios Avançados",
      description: "Gráficos detalhados e insights personalizados sobre seu ciclo",
    },
    {
      icon: Download,
      title: "Exportação em PDF",
      description: "Leve seus dados para consultas médicas em formato profissional",
    },
    {
      icon: Bell,
      title: "Notificações Ilimitadas",
      description: "Alertas personalizados para você e seu parceiro",
    },
    {
      icon: Heart,
      title: "Conteúdo Exclusivo",
      description: "Artigos, dicas e guias sobre saúde feminina",
    },
    {
      icon: Calendar,
      title: "Histórico Completo",
      description: "Acesso ilimitado a todo seu histórico de ciclos",
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-4 rounded-2xl">
              <Crown className="w-12 h-12 text-white" />
            </div>
          </div>
          <DialogTitle className="text-3xl text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            CicloZen Premium
          </DialogTitle>
          <DialogDescription className="text-center text-base">
            Desbloqueie todo o potencial do seu acompanhamento menstrual
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-6">
          {/* Pricing */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 text-center space-y-4">
            <Badge className="bg-gradient-to-r from-orange-400 to-pink-500 text-white border-0">
              🎉 Oferta de Lançamento
            </Badge>
            <div>
              <p className="text-4xl font-bold text-gray-800">
                R$ 9,90
                <span className="text-lg font-normal text-gray-600">/mês</span>
              </p>
              <p className="text-sm text-gray-600 mt-2">
                ou <span className="font-semibold text-purple-600">R$ 89,90/ano</span> (economize 25%)
              </p>
            </div>
            <div className="bg-white/60 rounded-xl p-3">
              <p className="text-sm font-medium text-gray-700">
                ✨ 7 dias grátis para novos usuários
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-800 text-lg">O que você ganha:</h3>
            <div className="grid gap-3">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-pink-100 hover:border-pink-200 transition-colors">
                    <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-2 rounded-lg flex-shrink-0">
                      <Icon className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 text-sm">{feature.title}</p>
                      <p className="text-xs text-gray-600 mt-1">{feature.description}</p>
                    </div>
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  </div>
                );
              })}
            </div>
          </div>

          <Separator />

          {/* Comparison */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-800 text-lg">Comparação de Planos</h3>
            <div className="grid grid-cols-2 gap-4">
              {/* Free Plan */}
              <div className="border border-gray-200 rounded-xl p-4 space-y-3">
                <div className="text-center">
                  <p className="font-semibold text-gray-800">Gratuito</p>
                  <p className="text-2xl font-bold text-gray-800 mt-2">R$ 0</p>
                </div>
                <Separator />
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2 text-gray-600">
                    <Check className="w-4 h-4 text-green-500" />
                    Calendário básico
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <Check className="w-4 h-4 text-green-500" />
                    Registro de sintomas
                  </li>
                  <li className="flex items-center gap-2 text-gray-400">
                    <Lock className="w-4 h-4" />
                    Previsões com IA
                  </li>
                  <li className="flex items-center gap-2 text-gray-400">
                    <Lock className="w-4 h-4" />
                    Relatórios avançados
                  </li>
                  <li className="flex items-center gap-2 text-gray-400">
                    <Lock className="w-4 h-4" />
                    Exportação PDF
                  </li>
                </ul>
              </div>

              {/* Premium Plan */}
              <div className="border-2 border-purple-300 rounded-xl p-4 space-y-3 bg-gradient-to-br from-purple-50 to-pink-50 relative">
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                  Recomendado
                </Badge>
                <div className="text-center">
                  <p className="font-semibold text-gray-800">Premium</p>
                  <p className="text-2xl font-bold text-purple-600 mt-2">R$ 9,90</p>
                </div>
                <Separator />
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2 text-gray-700">
                    <Check className="w-4 h-4 text-green-500" />
                    Tudo do gratuito
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <Zap className="w-4 h-4 text-purple-500" />
                    Previsões com IA
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <Zap className="w-4 h-4 text-purple-500" />
                    Relatórios avançados
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <Zap className="w-4 h-4 text-purple-500" />
                    Exportação PDF
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <Zap className="w-4 h-4 text-purple-500" />
                    Conteúdo exclusivo
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3 pt-4">
            <Button 
              onClick={onSubscribe}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white h-12 text-base"
            >
              <Crown className="w-5 h-5 mr-2" />
              Começar teste grátis de 7 dias
            </Button>
            <p className="text-xs text-center text-gray-500">
              Cancele quando quiser • Sem compromisso • Pagamento seguro
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
