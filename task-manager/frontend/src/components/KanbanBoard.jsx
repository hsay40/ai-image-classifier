import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd';
import { motion } from 'framer-motion';

const statuses = [
  { key: 'todo', title: 'To Do' },
  { key: 'in-progress', title: 'In Progress' },
  { key: 'done', title: 'Done' }
];

const KanbanBoard = ({ tasks, onDrop, onDelete, onToggleComplete }) => {
  const grouped = statuses.reduce((acc, col) => {
    acc[col.key] = tasks.filter((task) => task.status === col.key);
    return acc;
  }, {});

  return (
    <DragDropContext onDragEnd={onDrop}>
      <div className="grid gap-4 lg:grid-cols-3">
        {statuses.map((column) => (
          <Droppable droppableId={column.key} key={column.key}>
            {(provided) => (
              <section ref={provided.innerRef} {...provided.droppableProps} className="glass min-h-64 rounded-xl p-3">
                <h3 className="mb-3 font-semibold">{column.title}</h3>
                <div className="space-y-3">
                  {grouped[column.key].map((task, index) => (
                    <Draggable draggableId={task._id} index={index} key={task._id}>
                      {(dragProvided) => (
                        <motion.article
                          ref={dragProvided.innerRef}
                          {...dragProvided.draggableProps}
                          {...dragProvided.dragHandleProps}
                          whileHover={{ scale: 1.01 }}
                          className="rounded-lg border bg-white p-3 dark:bg-slate-900"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-medium">{task.title}</h4>
                            <button onClick={() => onDelete(task._id)} className="text-xs text-red-500">Delete</button>
                          </div>
                          <p className="mt-1 text-xs text-slate-500">{task.category} • {task.priority}</p>
                          <p className="text-xs text-slate-500">Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'N/A'}</p>
                          <p className="mt-2 text-sm">{task.description}</p>
                          <button onClick={() => onToggleComplete(task)} className="mt-2 text-xs text-brand-700 dark:text-brand-50">
                            {task.completed ? 'Mark Pending' : 'Mark Completed'}
                          </button>
                        </motion.article>
                      )}
                    </Draggable>
                  ))}
                </div>
                {provided.placeholder}
              </section>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
