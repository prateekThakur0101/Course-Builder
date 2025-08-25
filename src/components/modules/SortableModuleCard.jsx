import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import ModuleCard from './ModuleCard';

const SortableModuleCard = (props) => {
  const {attributes,listeners,setNodeRef,transform,transition,isDragging} = useSortable({ id: props.module.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <ModuleCard {...props} dragHandleProps={listeners} />
    </div>
  );
};

export default SortableModuleCard;
