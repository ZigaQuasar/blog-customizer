import { CSSProperties, useState, useEffect } from 'react';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import {
	defaultArticleState,
	ArticleStateType,
} from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

export const App = () => {
	const [currentArticleState, setCurrentArticleState] =
		useState(defaultArticleState);
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	const handleApply = (newState: ArticleStateType) => {
		setCurrentArticleState(newState);
		setIsSidebarOpen(false);
	};

	const handleReset = () => {
		setCurrentArticleState(defaultArticleState);
		setIsSidebarOpen(false);
	};

	return (
		<main
			className={styles.main}
			style={
				{
					'--font-family': currentArticleState.fontFamilyOption.value,
					'--font-size': currentArticleState.fontSizeOption.value,
					'--font-color': currentArticleState.fontColor.value,
					'--container-width': currentArticleState.contentWidth.value,
					'--bg-color': currentArticleState.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				currentArticleState={currentArticleState}
				defaultArticleState={defaultArticleState}
				onApply={handleApply}
				onReset={handleReset}
				isOpen={isSidebarOpen}
				onOpenChange={setIsSidebarOpen}
			/>
			<Article />
		</main>
	);
};
