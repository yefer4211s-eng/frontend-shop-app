

interface Props {
    title: string;
    subTitle?: string;
}

export const CustomJumbotron = ({ title, subTitle }: Props) => {
    const defaultSubtitle = 'Ropa Minimalista'
    return (
        < section className="py-10 px-4 lg:px-8 bg-muted/30" >
            <div className="container mx-auto text-center">
                <h1 className="font-monserrat text-2xl lg:text-6xl tracking-tight mb-6">
                    {title}
                </h1>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    {subTitle || defaultSubtitle}
                </p>
            </div>
        </section >
    );
}
