export namespace TAuth {
	export type OAuthState = 'yandex' | 'google' | 'vk';

	export type Login = {
		username: string;
		password: string;
		grant_type?: string;
		scope?: string;
		client_id?: string;
		client_secret?: string;
	};

	export type Register = {
		email: string;
		password1: string;
		password2: string;
		last_name?: string;
		first_name?: string;
		verify_url?: string;
		referral_id?: number;
	};

	export type ChangeEmail = {
		confirm_url: string;
		to_email: string;
	};

	export type ConfirmChangeEmail = {
		token: string;
		email: string;
	};

	export type RecoveryPassword = {
		new_password1: string;
		new_password2: string;
	};

	export type ForgotPassword = {
		to_email?: string;
		forgot_url?: string;
	};

	export type PasswordChange = RecoveryPassword & {
		old_password: string;
	};

	export type RequestUrlOAuth = {
		provider: string;
		callback_url: string;
	};

	export type RequestOAuthLogin = {
		code: string;
		state: OAuthState;
		redirect_uri: string;
		code_verifier?: string;
	};
}
