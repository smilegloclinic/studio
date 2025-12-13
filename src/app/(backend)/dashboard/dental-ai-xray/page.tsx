
"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrainCircuit, Upload, Wand2, Loader2, FileX } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

export default function DentalXrayAnalysisPage() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const imagePreview = useMemo(() => {
    if (imageFile) {
      return URL.createObjectURL(imageFile);
    }
    return null;
  }, [imageFile]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type.startsWith("image/")) {
        setImageFile(file);
        setAnalysisResult(null); // Reset previous analysis
      } else {
        toast({
          title: "Invalid File Type",
          description: "Please upload a valid image file.",
          variant: "destructive",
        });
      }
    }
  };

  const handleAnalyze = async () => {
    if (!imageFile) {
      toast({
        title: "No Image Selected",
        description: "Please upload an X-ray image to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);

    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // In a real application, you would call your Genkit flow here
    // const reader = new FileReader();
    // reader.readAsDataURL(imageFile);
    // reader.onload = async () => {
    //   const dataUri = reader.result as string;
    //   try {
    //     const result = await analyzeXrayFlow({ imageDataUri: dataUri });
    //     setAnalysisResult(result.analysis);
    //   } catch (error) {
    //     toast({ title: "Analysis Failed", variant: "destructive" });
    //   } finally {
    //     setIsLoading(false);
    //   }
    // };
    
    setAnalysisResult(
        "The analysis of the dental X-ray reveals several key findings. There is evidence of a periapical lesion associated with the lower left first molar (tooth #19), suggesting chronic inflammation or infection. Additionally, moderate horizontal bone loss is observed across the mandibular anterior region. A carious lesion is noted on the distal surface of the upper right second premolar (tooth #4). All third molars (wisdom teeth) are present and appear to be impacted."
    );
    setIsLoading(false);
  };
  
  const handleRemoveImage = () => {
    setImageFile(null);
    setAnalysisResult(null);
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline flex items-center gap-2">
          <BrainCircuit className="h-8 w-8" />
          Dental AI X-ray Analysis
        </h1>
        <p className="text-muted-foreground">
          Upload a dental X-ray image to get an AI-powered analysis and report.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <Card>
          <CardHeader>
            <CardTitle>Upload X-ray Image</CardTitle>
            <CardDescription>
              Select or drag-and-drop an image file for analysis.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {imagePreview ? (
              <div className="space-y-4">
                <div className="relative border-2 border-dashed rounded-lg p-2">
                    <Image
                      src={imagePreview}
                      alt="X-ray preview"
                      width={500}
                      height={500}
                      className="w-full h-auto rounded-md object-contain"
                    />
                     <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-7 w-7"
                        onClick={handleRemoveImage}
                      >
                        <FileX className="h-4 w-4" />
                        <span className="sr-only">Remove image</span>
                      </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center w-full">
                <Label
                  htmlFor="xray-upload"
                  className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted"
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-10 h-10 mb-3 text-muted-foreground" />
                    <p className="mb-2 text-sm text-muted-foreground">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG, or GIF (MAX. 800x400px)
                    </p>
                  </div>
                  <Input
                    id="xray-upload"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </Label>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleAnalyze} disabled={!imageFile || isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Analyze X-ray
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
        
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle>Analysis Report</CardTitle>
            <CardDescription>
                The AI-generated report will appear here.
            </CardDescription>
          </CardHeader>
          <CardContent className="min-h-[200px]">
            {isLoading ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                    <Loader2 className="h-12 w-12 animate-spin mb-4 text-primary" />
                    <p className="text-lg">Analyzing X-ray image...</p>
                    <p className="text-sm">Please wait a moment.</p>
                </div>
            ) : analysisResult ? (
                <div className="space-y-4 text-sm whitespace-pre-wrap">
                    <p>{analysisResult}</p>
                    <Alert>
                        <AlertTitle className="font-semibold">Disclaimer</AlertTitle>
                        <AlertDescription>
                            This AI-generated analysis is for informational purposes only and should not be used as a substitute for professional medical advice, diagnosis, or treatment.
                        </AlertDescription>
                    </Alert>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                    <BrainCircuit className="h-12 w-12 mb-4" />
                    <p className="text-lg">Your analysis will be displayed here.</p>
                    <p className="text-sm">Upload an image and click "Analyze X-ray" to begin.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
