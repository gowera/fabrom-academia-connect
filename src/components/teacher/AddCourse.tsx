
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Plus, Save, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import CourseImageUpload from "./CourseImageUpload";
import CourseStepForm from "./CourseStepForm";
import CourseStepItem from "./CourseStepItem";
import { CourseFormData, CourseStep } from "@/types/course";

const AddCourse = () => {
  const [steps, setSteps] = useState<CourseStep[]>([]);
  const [showStepForm, setShowStepForm] = useState(false);
  const [editingStep, setEditingStep] = useState<CourseStep | null>(null);
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CourseFormData>({
    defaultValues: {
      title: "",
      description: "",
      level: "licence",
      steps: [],
    }
  });

  const watchedLevel = watch("level");

  const handleAddStep = (step: CourseStep) => {
    if (editingStep) {
      setSteps(prev => prev.map(s => s.id === editingStep.id ? step : s));
      setEditingStep(null);
    } else {
      setSteps(prev => [...prev, { ...step, order: prev.length + 1 }]);
    }
    setShowStepForm(false);
  };

  const handleEditStep = (step: CourseStep) => {
    setEditingStep(step);
    setShowStepForm(true);
  };

  const handleDeleteStep = (stepId: string) => {
    setSteps(prev => prev.filter(s => s.id !== stepId).map((s, index) => ({ ...s, order: index + 1 })));
  };

  const handleMoveStep = (stepId: string, direction: 'up' | 'down') => {
    const currentIndex = steps.findIndex(s => s.id === stepId);
    if (
      (direction === 'up' && currentIndex === 0) ||
      (direction === 'down' && currentIndex === steps.length - 1)
    ) {
      return;
    }

    const newSteps = [...steps];
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    [newSteps[currentIndex], newSteps[targetIndex]] = [newSteps[targetIndex], newSteps[currentIndex]];
    
    newSteps.forEach((step, index) => {
      step.order = index + 1;
    });
    
    setSteps(newSteps);
  };

  const onSubmit = async (data: CourseFormData) => {
    try {
      const courseData = {
        ...data,
        steps,
        coverImageFile,
      };

      console.log("Données du cours à sauvegarder:", courseData);

      // TODO: Implémenter la sauvegarde avec Firebase/Supabase
      // await saveCourse(courseData);

      toast({
        title: "Cours créé avec succès",
        description: `Le cours "${data.title}" a été créé avec ${steps.length} étape(s).`,
      });

      // Reset form
      // reset();
      // setSteps([]);
      // setCoverImageFile(null);

    } catch (error) {
      console.error("Erreur lors de la création du cours:", error);
      toast({
        title: "Erreur",
        description: "Impossible de créer le cours. Veuillez réessayer.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h1 className="text-2xl lg:text-3xl font-bold text-white">Créer un nouveau cours</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Informations générales */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Informations générales</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="title" className="text-slate-300">Titre du cours *</Label>
              <Input
                id="title"
                {...register("title", { required: "Le titre est requis" })}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Introduction aux Mathématiques"
              />
              {errors.title && (
                <p className="text-red-400 text-sm mt-1">{errors.title.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="description" className="text-slate-300">Description générale *</Label>
              <Textarea
                id="description"
                {...register("description", { required: "La description est requise" })}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Décrivez le contenu et les objectifs du cours..."
                rows={4}
              />
              {errors.description && (
                <p className="text-red-400 text-sm mt-1">{errors.description.message}</p>
              )}
            </div>

            <div>
              <Label className="text-slate-300">Niveau d'enseignement *</Label>
              <Select value={watchedLevel} onValueChange={(value) => setValue("level", value as any)}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Sélectionner le niveau" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="licence" className="text-white">Licence</SelectItem>
                  <SelectItem value="master" className="text-white">Master</SelectItem>
                  <SelectItem value="doctorat" className="text-white">Doctorat</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <CourseImageUpload
              onImageSelect={setCoverImageFile}
              selectedImage={coverImageFile}
            />
          </CardContent>
        </Card>

        {/* Étapes du cours */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-white">Étapes du cours ({steps.length})</CardTitle>
              <Button
                type="button"
                onClick={() => {
                  setEditingStep(null);
                  setShowStepForm(!showStepForm);
                }}
                className="bg-fabrom-primary hover:bg-fabrom-primary/90"
              >
                <Plus size={16} className="mr-2" />
                Ajouter une étape
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {showStepForm && (
              <CourseStepForm
                step={editingStep}
                onSave={handleAddStep}
                onCancel={() => {
                  setShowStepForm(false);
                  setEditingStep(null);
                }}
              />
            )}

            {steps.length === 0 && !showStepForm && (
              <div className="text-center py-8 text-slate-400">
                <p>Aucune étape ajoutée pour le moment.</p>
                <p className="text-sm">Cliquez sur "Ajouter une étape" pour commencer.</p>
              </div>
            )}

            {steps.map((step, index) => (
              <CourseStepItem
                key={step.id}
                step={step}
                index={index}
                totalSteps={steps.length}
                onEdit={handleEditStep}
                onDelete={handleDeleteStep}
                onMove={handleMoveStep}
              />
            ))}
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-end">
          <Button
            type="button"
            variant="outline"
            className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700"
          >
            <Eye size={16} className="mr-2" />
            Prévisualiser
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting || steps.length === 0}
            className="bg-fabrom-primary hover:bg-fabrom-primary/90"
          >
            <Save size={16} className="mr-2" />
            {isSubmitting ? "Création..." : "Créer le cours"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddCourse;
