import { getImageUrl } from '@/api/todoApi';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function TodoInfoDialog({ item, onOpenChange, open }) {
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="max-w-[560px] gap-5 rounded-2xl p-6">
        {item && (
          <>
            <DialogHeader>
              <DialogTitle className="text-3xl font-black text-[#242426]">{item.name}</DialogTitle>
              <DialogDescription className="text-base leading-[1.45]">{item.description}</DialogDescription>
            </DialogHeader>

            <Badge className="w-fit bg-[#fff0e9] text-[#ff4d0a] hover:bg-[#fff0e9]" variant="secondary">
              {item.isCompleted ? 'Completed' : 'Not completed'}
            </Badge>

            <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
              {item.images?.length ? (
                item.images.map((image) => (
                  <img
                    alt={item.name}
                    className="h-36 w-full rounded-xl object-cover"
                    key={image.id}
                    src={getImageUrl(image.imageName)}
                  />
                ))
              ) : (
                <img alt={item.name} className="col-span-full h-52 w-full rounded-xl object-cover" src="/assets/hero-thali.png" />
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
