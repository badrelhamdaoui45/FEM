"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { generateStoryAction } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Wand2, Loader2, AlertCircle } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  successStory: '',
  error: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Génération en cours...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Générer l'histoire
        </>
      )}
    </Button>
  );
}

export function SuccessStoryGenerator() {
  const [state, formAction] = useFormState(generateStoryAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Erreur de génération",
        description: state.error,
      });
    }
  }, [state.error, toast]);


  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">1. Entrez les témoignages</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={formAction}>
            <div className="space-y-4">
              <Textarea
                name="testimonials"
                placeholder="Copiez-collez ici les témoignages. Séparez-les par une ligne vide pour de meilleurs résultats."
                rows={15}
                className="font-body"
                required
              />
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">2. Histoire de succès générée</CardTitle>
        </CardHeader>
        <CardContent>
          {state.successStory ? (
            <div className="prose prose-sm sm:prose-base dark:prose-invert font-body p-4 bg-background rounded-md whitespace-pre-wrap">
              {state.successStory}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full min-h-[300px] text-center text-muted-foreground p-4 border-2 border-dashed rounded-md">
              <p>L'histoire générée par l'IA apparaîtra ici.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
