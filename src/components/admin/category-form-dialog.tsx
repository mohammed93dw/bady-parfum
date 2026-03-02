'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useFirestore } from '@/firebase';
import { addDoc, collection, doc, setDoc } from 'firebase/firestore';
import type { Category } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const categorySchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
});

type CategoryFormValues = z.infer<typeof categorySchema>;

interface CategoryFormDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  category: Category | null;
}

export function CategoryFormDialog({
  isOpen,
  setIsOpen,
  category,
}: CategoryFormDialogProps) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
        name: '',
        description: '',
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (category) {
        form.reset(category);
      } else {
        form.reset({
          name: '',
          description: '',
        });
      }
    }
  }, [category, form, isOpen]);

  const onSubmit = (data: CategoryFormValues) => {
    if (!firestore) return;
    setIsSubmitting(true);
    
    const submissionData = { ...data, description: data.description || "" };
    
    const promise = category 
      ? setDoc(doc(firestore, 'categories', category.id), submissionData, { merge: true })
      : addDoc(collection(firestore, 'categories'), submissionData);

    promise
      .then(() => {
        toast({ title: category ? 'Category updated' : 'Category created' });
        setIsOpen(false);
      })
      .catch(serverError => {
        const operation = category ? 'update' : 'create';
        const path = category ? `categories/${category.id}` : 'categories';
        const permissionError = new FirestorePermissionError({
            path,
            operation,
            requestResourceData: submissionData
        });
        errorEmitter.emit('permission-error', permissionError);
        toast({
            variant: 'destructive',
            title: `Permission Denied`,
            description: `You do not have permission to ${operation} categories.`,
        });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-xl">
         <DialogHeader>
          <DialogTitle>{category ? 'Edit Category' : 'Add New Category'}</DialogTitle>
          <DialogDescription>
            {category ? 'Update the details of this category.' : 'Add a new product category.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <div className="space-y-4 py-4">
                    <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} placeholder="e.g. Floral" /></FormControl><FormMessage /></FormItem>
                    )}/>
                    <FormField control={form.control} name="description" render={({ field }) => (
                        <FormItem><FormLabel>Description (Optional)</FormLabel><FormControl><Textarea {...field} placeholder="A short description of the category."/></FormControl><FormMessage /></FormItem>
                    )}/>
                </div>
                <DialogFooter className="pt-6 border-t">
                    <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {category ? 'Save Changes' : 'Create Category'}
                    </Button>
                </DialogFooter>
            </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
