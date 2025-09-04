
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useFormStatus } from 'react-dom';
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useToast } from "@/hooks/use-toast";
import { submitDonationFormAction } from "@/app/actions";
import { Heart, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Le nom doit contenir au moins 2 caractères.",
  }),
  email: z.string().email({
    message: "Veuillez entrer une adresse email valide.",
  }),
  amount: z.number().positive({
    message: "Le montant doit être positif."
  }),
});

const presetAmounts = [10, 25, 50, 100];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Traitement en cours...
        </>
      ) : (
        <>
          <Heart className="mr-2 h-4 w-4" /> Faire un don
        </>
      )}
    </Button>
  );
}

export function DonationForm() {
  const { toast } = useToast();
  const [customAmount, setCustomAmount] = useState('');
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  const handleAmountClick = (amount: number) => {
    form.setValue("amount", amount, { shouldValidate: true });
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomAmount(value);
    const parsedValue = parseFloat(value);
    if (!isNaN(parsedValue) && parsedValue > 0) {
      form.setValue("amount", parsedValue, { shouldValidate: true });
    } else {
       form.setValue("amount", 0);
    }
  }


  async function onSubmit(values: z.infer<typeof formSchema>) {
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    const result = await submitDonationFormAction(formData);

    if (result.success) {
      toast({
        title: "Don reçu !",
        description: "Un immense merci pour votre générosité. Votre soutien fait toute la différence.",
      });
      form.reset();
      setCustomAmount('');
    } else {
      toast({
        variant: "destructive",
        title: "Erreur de paiement",
        description: result.error || "Une erreur s'est produite. Veuillez réessayer.",
      });
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Soutenir FEM Support</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
                <FormLabel>Choisissez un montant</FormLabel>
                <div className="grid grid-cols-2 gap-2">
                    {presetAmounts.map(amount => (
                        <Button 
                          type="button"
                          key={amount}
                          variant={form.watch('amount') === amount ? "default" : "outline"}
                          onClick={() => handleAmountClick(amount)}
                        >
                          {amount} €
                        </Button>
                    ))}
                </div>
                 <FormField
                    control={form.control}
                    name="amount"
                    render={() => (
                      <FormItem>
                         <FormControl>
                            <Input 
                              type="number"
                              placeholder="Ou un montant personnalisé"
                              value={customAmount}
                              onChange={handleCustomAmountChange}
                              className="mt-2"
                            />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
            </div>
            
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Votre nom complet</FormLabel>
                  <FormControl>
                    <Input placeholder="Jane Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Votre email (pour le reçu)</FormLabel>
                  <FormControl>
                    <Input placeholder="jane.doe@exemple.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <SubmitButton />
             <p className="text-xs text-center text-muted-foreground pt-2">
                Paiement sécurisé. Votre don est précieux.
            </p>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
