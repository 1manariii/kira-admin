import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface StoreState {
	taskId: string[];
	onDeleteTaskId: (taskId: string) => void;
	onAddTaskId: (taskId: string) => void;
}

export const useFeedStore = create<StoreState>()(
	persist(
		(set, get) => ({
			taskId: [],
			onDeleteTaskId: id => {
				const currentTaskIds = get().taskId;
				set({ taskId: currentTaskIds.filter(v => v !== id) });
			},
			onAddTaskId: id => {
				const currentTaskIds = get().taskId;
				set({ taskId: [...currentTaskIds, id] });
			}
		}),
		{
			name: 'feed-storage'
		}
	)
);
