// biome-ignore lint/suspicious/noExplicitAny: <this is required to correctly identify and exclude function types from the recursive object mapping>
export type DeepMutableOptional<T> = T extends (...args: any[]) => any
	? T
	: T extends ReadonlyArray<infer U>
		? DeepMutableOptional<U>[]
		: T extends object
			? { readonly [K in keyof T]?: DeepMutableOptional<T[K]> }
			: T
