import { CheckCircle2, Edit3, Eye, Star, Trash2 } from 'lucide-react';
import { getImageUrl } from '@/api/todoApi';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function TodoCard({ item, onEditDish, onInfoDish, onRemoveDish, onToggleDish }) {
  const image = item.images?.[0]?.imageName;

  return (
    <Card className="relative min-h-[290px] overflow-visible rounded-[10px] bg-[#fff0e9] pb-[18px] pt-[94px] ring-0">
      <div className="absolute -top-[70px] left-1/2 flex size-[150px] -translate-x-1/2 items-center justify-center rounded-full border-4 border-dashed border-[#ff4d0a] bg-white">
        <img
          alt={item.name}
          className="size-28 rounded-full object-cover"
          src={image ? getImageUrl(image) : '/assets/hero-thali.png'}
        />
      </div>

      <CardContent className="px-[18px]">
        <Badge className="h-auto bg-transparent px-0 text-base font-black text-[#ff4d0a] hover:bg-transparent">
          {item.isCompleted ? 'Completed' : 'Indian Food'}
        </Badge>
        <h3 className="mb-2 mt-1 text-xl font-black leading-tight text-[#242426]">{item.name}</h3>
        <p className="line-clamp-2 text-sm leading-[1.45] text-[#8d8a90]">{item.description}</p>

        <div className="mb-3 mt-3 flex items-center gap-0.5 text-[#7b777d]">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star className="fill-[#ffc107] text-[#ffc107]" key={index} size={14} />
          ))}
          <span className="ml-1 text-sm">(100)</span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <strong className="text-[28px] font-black text-[#242426]">Rs 250</strong>
          <div className="flex gap-2">
            <Button
              className="size-[34px] rounded-full bg-[#ff6b2b] text-white hover:bg-[#ed5c1f]"
              onClick={() => onInfoDish(item.id)}
              size="icon"
              title="Info"
              type="button"
            >
              <Eye size={16} />
            </Button>
            <Button
              className="size-[34px] rounded-full bg-[#222] text-white hover:bg-[#3a3a3a]"
              onClick={() => onEditDish(item)}
              size="icon"
              title="Edit"
              type="button"
            >
              <Edit3 size={16} />
            </Button>
            <Button
              className="size-[34px] rounded-full bg-[#159b5b] text-white hover:bg-[#11814c]"
              onClick={() => onToggleDish(item.id)}
              size="icon"
              title="Done"
              type="button"
            >
              <CheckCircle2 size={16} />
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  className="size-[34px] rounded-full bg-[#d93232] text-white hover:bg-[#bd2828]"
                  size="icon"
                  title="Delete"
                  type="button"
                >
                  <Trash2 size={16} />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogMedia className="bg-red-50 text-[#d93232]">
                    <Trash2 />
                  </AlertDialogMedia>
                  <AlertDialogTitle>Delete dish?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will remove {item.name} from the menu. You cannot undo this action.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-[#d93232] text-white hover:bg-[#bd2828]"
                    onClick={() => onRemoveDish(item.id)}
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
