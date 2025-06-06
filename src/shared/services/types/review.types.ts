import { IPaginate, TCommon } from './common.types';

export namespace TReview {
	export type Create = {
		mark: number;
		text: string;
		supplier_id: number;
	};

	export type Update = Omit<Partial<Create>, 'supplier_id'> & {
		id: number;
	};
	export type AddReview = {
		id: number;
		text: string;
	};

	export type DataMini = {
		id: number;
		mark: number;
		text: string;
		rep_response: string;
		supplier_id: number;
		user_id: number;
		created_at: string;
	};

	export type Data = {
		id: number;
		mark: number;
		text: string;
		rep_response: string;
		created_at: string;
		user: {
			last_name: string;
			first_name: string;
		};
		likes: number;
		dislikes: number;
		user_reaction: 'like' | 'dislike';
	};

	export type UserReview = {
		id: number;
		mark: number;
		text: string;
		rep_response: string;
		supplier_id: number;
		user_id: number;
		created_at: string;
	};

	export type DataDetail = {
		user_review: UserReview;
		reviews_count: Record<number, string>;
		reviews: Data[];
		rating: number;
	};

	export type Filter = IPaginate & {
		supplier_id: number;
		order_by?: string;
	};

	export type ResponseReviewList = TCommon.Response<DataDetail>;

	export type CreateComplaint = {
		reason: string;
		review_id: number;
	};

	export type Complaint = {
		id: number;
		reason: string;
		review_id: number;
		user_id: number;
		created_at: string;
	};

	export type ReactionUpdate = {
		review_id: number;
		is_like: boolean;
	};

	export type Reaction = ReactionUpdate & {
		id: number;
		created_at: string;
		updated_at: string;
	};
}
