"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Mail, Phone, MessageCircle, Handshake } from "lucide-react";

const LostPendriveContact = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 p-4">
      <Card className="max-w-md w-full rounded-xl shadow-lg text-center">
        <CardHeader className="pb-4">
          <CardTitle className="text-3xl font-bold text-blue-700 mb-3 flex items-center justify-center gap-3">
            <Search className="h-8 w-8" /> Pendrive Encontrado?
          </CardTitle>
          <CardDescription className="text-gray-700 text-lg">
            Este dispositivo pertence a alguém. Por favor, entre em contato:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 my-6">
            <div className="mb-4">
              <span className="block font-semibold text-gray-600 mb-1">Nome</span>
              <span className="text-gray-900 font-medium">Rick Leles</span>
            </div>
            <div className="mb-4">
              <span className="block font-semibold text-gray-600 mb-1">E-mail</span>
              <Button variant="link" asChild className="p-0 h-auto text-blue-600 hover:text-blue-800">
                <a href="mailto:fleles324@gmail.com" className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4" /> fleles324@gmail.com
                </a>
              </Button>
            </div>
            <div className="mb-4">
              <span className="block font-semibold text-gray-600 mb-1">Telefone</span>
              <Button variant="link" asChild className="p-0 h-auto text-blue-600 hover:text-blue-800">
                <a href="tel:+5592981260140" className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4" /> (92) 98126-0140
                </a>
              </Button>
            </div>
            <div className="mb-0">
              <span className="block font-semibold text-gray-600 mb-1">WhatsApp</span>
              <Button variant="link" asChild className="p-0 h-auto text-blue-600 hover:text-blue-800">
                <a href="https://wa.me/5592981260140" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" /> Enviar mensagem
                </a>
              </Button>
            </div>
          </div>

          <p className="text-sm text-gray-600 mt-5 pt-5 border-t border-dashed border-gray-300 flex items-center justify-center gap-2">
            <Handshake className="h-4 w-4" /> Agradeço profundamente pela sua honestidade e gentileza. Sua atitude faz toda a diferença!
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default LostPendriveContact;