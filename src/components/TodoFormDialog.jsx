import { ErrorMessage, Field, Form, Formik } from 'formik';
import { Loader2 } from 'lucide-react';
import * as Yup from 'yup';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const schema = Yup.object({
  name: Yup.string().required('Name is required').min(2, 'Minimum 2 letters'),
  description: Yup.string().required('Description is required').min(2, 'Minimum 2 letters'),
  images: Yup.mixed().test('images', 'Choose an image', function (value) {
    if (this.parent.id) return true;
    return value && value.length > 0;
  }),
});

export function TodoFormDialog({ editItem, onOpenChange, open, saveData }) {
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="max-w-[520px] gap-6 rounded-2xl p-6">
        <DialogHeader>
          <DialogTitle className="text-3xl font-black text-[#242426]">
            {editItem ? 'Edit dish' : 'Add dish'}
          </DialogTitle>
          <DialogDescription>
            {editItem ? 'Update the menu item details.' : 'Create a new dish and upload its image.'}
          </DialogDescription>
        </DialogHeader>

        <Formik
          enableReinitialize
          initialValues={{
            id: editItem?.id || '',
            name: editItem?.name || '',
            description: editItem?.description || '',
            images: [],
          }}
          key={editItem?.id || 'new-dish'}
          onSubmit={saveData}
          validationSchema={schema}
        >
          {({ isSubmitting, setFieldValue }) => (
            <Form className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Field name="name">
                  {({ field }) => (
                    <Input
                      {...field}
                      className="h-12 rounded-xl border-[#e3d4ce]"
                      id="name"
                      placeholder="Masala Dosa"
                    />
                  )}
                </Field>
                <ErrorMessage className="text-sm text-[#d93232]" component="p" name="name" />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Field name="description">
                  {({ field }) => (
                    <Textarea
                      {...field}
                      className="min-h-[110px] rounded-xl border-[#e3d4ce]"
                      id="description"
                      placeholder="Fresh and tasty food"
                    />
                  )}
                </Field>
                <ErrorMessage className="text-sm text-[#d93232]" component="p" name="description" />
              </div>

              {!editItem && (
                <div className="grid gap-2">
                  <Label htmlFor="images">Image</Label>
                  <Input
                    accept="image/*"
                    className="h-12 rounded-xl border-[#e3d4ce] file:mr-3 file:rounded-lg file:bg-[#fff0e9] file:px-3 file:text-[#ff4d0a]"
                    id="images"
                    multiple
                    onChange={(event) => setFieldValue('images', event.target.files)}
                    type="file"
                  />
                  <ErrorMessage className="text-sm text-[#d93232]" component="p" name="images" />
                </div>
              )}

              <Button
                className="mt-2 h-11 w-full rounded-full bg-[#ff6b2b] font-black text-white hover:bg-[#ed5c1f]"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting && <Loader2 className="animate-spin" size={16} />}
                Save
              </Button>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
}
