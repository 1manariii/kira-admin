export namespace TPrice {
	export interface Source {
		id?: number;
		url?: string;
		frozen?: string | null;
	}

	export interface HistorySource {
		id?: number;
		url: string;
		created_at: string;
		file: string;
	}

	export type SourceData = Omit<Source, 'id'>;

	export interface Update {
		file: File;
	}
}
