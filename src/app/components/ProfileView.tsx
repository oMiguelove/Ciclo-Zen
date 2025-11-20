"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { 
  User, Mail, Calendar, Heart, Bell, Crown, Settings, 
  Download, Share2, LogOut, Baby, Moon, Shield, Users 
} from "lucide-react";
import { toast } from "sonner";

interface ProfileViewProps {
  isPremium: boolean;
  onUpgrade: () => void;
}

export default function ProfileView({ isPremium, onUpgrade }: ProfileViewProps) {
  const [notifications, setNotifications] = useState({
    period: true,
    ovulation: true,
    fertile: true,
    symptoms: false,
    partner: false,
  });

  const userProfile = {
    name: "Jessica Silva",
    email: "jessica@email.com",
    cycleLength: 28,
    periodLength: 5,
    joinDate: "Janeiro 2024",
    streak: 12,
  };

  const handleExportData = () => {
    toast.success("Seus dados estão sendo preparados para download!");
  };

  const handleShareWithPartner = () => {
    toast.success("Link de compartilhamento copiado!");
  };

  return (
    <div className="space-y-4">
      {/* Profile Header */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-pink-400 to-purple-500 p-4 rounded-2xl">
              <User className="w-12 h-12 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800">{userProfile.name}</h2>
              <p className="text-sm text-gray-600">{userProfile.email}</p>
              <div className="flex items-center gap-2 mt-2">
                {isPremium ? (
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                    <Crown className="w-3 h-3 mr-1" />
                    Premium
                  </Badge>
                ) : (
                  <Badge variant="outline" className="border-gray-300">
                    Plano Gratuito
                  </Badge>
                )}
                <Badge variant="outline" className="border-orange-300 text-orange-600">
                  🔥 {userProfile.streak} dias
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cycle Settings */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-pink-500" />
            Configurações do Ciclo
          </CardTitle>
          <CardDescription>Personalize seu acompanhamento</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cycleLength">Duração média do ciclo (dias)</Label>
            <Input 
              id="cycleLength" 
              type="number" 
              defaultValue={userProfile.cycleLength}
              className="max-w-xs"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="periodLength">Duração da menstruação (dias)</Label>
            <Input 
              id="periodLength" 
              type="number" 
              defaultValue={userProfile.periodLength}
              className="max-w-xs"
            />
          </div>
          <Button className="bg-pink-500 hover:bg-pink-600 text-white">
            Salvar alterações
          </Button>
        </CardContent>
      </Card>

      {/* Health Conditions */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800 flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-500" />
            Condições de Saúde
          </CardTitle>
          <CardDescription>Ajuda a personalizar previsões</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3">
              <Baby className="w-5 h-5 text-purple-500" />
              <span className="text-sm font-medium text-gray-700">Modo Gravidez</span>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5 text-indigo-500" />
              <span className="text-sm font-medium text-gray-700">Menopausa</span>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-pink-500" />
              <span className="text-sm font-medium text-gray-700">SOP (Ovário Policístico)</span>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800 flex items-center gap-2">
            <Bell className="w-5 h-5 text-purple-500" />
            Notificações
          </CardTitle>
          <CardDescription>Escolha o que deseja receber</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span className="text-sm font-medium text-gray-700">Início da menstruação</span>
            <Switch 
              checked={notifications.period}
              onCheckedChange={(checked) => setNotifications({...notifications, period: checked})}
            />
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span className="text-sm font-medium text-gray-700">Período de ovulação</span>
            <Switch 
              checked={notifications.ovulation}
              onCheckedChange={(checked) => setNotifications({...notifications, ovulation: checked})}
            />
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span className="text-sm font-medium text-gray-700">Janela fértil</span>
            <Switch 
              checked={notifications.fertile}
              onCheckedChange={(checked) => setNotifications({...notifications, fertile: checked})}
            />
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <span className="text-sm font-medium text-gray-700">Lembrete de sintomas</span>
            <Switch 
              checked={notifications.symptoms}
              onCheckedChange={(checked) => setNotifications({...notifications, symptoms: checked})}
            />
          </div>
        </CardContent>
      </Card>

      {/* Partner Sharing */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800 flex items-center gap-2">
            <Users className="w-5 h-5 text-pink-500" />
            Compartilhar com Parceiro
          </CardTitle>
          <CardDescription>Notificações personalizadas para seu parceiro</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-pink-50 rounded-xl p-4">
            <p className="text-sm text-gray-700 mb-3">
              Seu parceiro receberá notificações carinhosas sobre seu ciclo, sem precisar instalar o app.
            </p>
            <div className="flex items-center justify-between p-3 bg-white rounded-lg">
              <span className="text-sm font-medium text-gray-700">Notificações para parceiro</span>
              <Switch 
                checked={notifications.partner}
                onCheckedChange={(checked) => setNotifications({...notifications, partner: checked})}
              />
            </div>
          </div>
          {notifications.partner && (
            <div className="space-y-2">
              <Label htmlFor="partnerEmail">Email do parceiro</Label>
              <div className="flex gap-2">
                <Input 
                  id="partnerEmail" 
                  type="email" 
                  placeholder="parceiro@email.com"
                  className="flex-1"
                />
                <Button onClick={handleShareWithPartner} variant="outline">
                  <Share2 className="w-4 h-4 mr-2" />
                  Enviar
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Data & Privacy */}
      <Card className="border-pink-100 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-gray-800 flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-500" />
            Dados & Privacidade
          </CardTitle>
          <CardDescription>Seus dados estão seguros</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={handleExportData}
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar dados em PDF
          </Button>
          <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50">
            <LogOut className="w-4 h-4 mr-2" />
            Sair da conta
          </Button>
        </CardContent>
      </Card>

      {/* Premium Upgrade */}
      {!isPremium && (
        <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Upgrade para Premium</h3>
                <p className="text-sm text-gray-600 mt-2">
                  Desbloqueie previsões com IA, relatórios avançados e muito mais
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-gray-800">R$ 9,90<span className="text-base font-normal text-gray-600">/mês</span></p>
                <p className="text-sm text-gray-600">ou R$ 89,90/ano (economize 25%)</p>
              </div>
              <Button 
                onClick={onUpgrade}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white h-12"
              >
                <Crown className="w-5 h-5 mr-2" />
                Começar teste grátis de 7 dias
              </Button>
              <p className="text-xs text-gray-500">Cancele quando quiser</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
