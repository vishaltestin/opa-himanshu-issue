import { useAuthStore } from '@/store/authStore';
import { motion } from 'framer-motion';
import parse from 'html-react-parser';
import Button from './Button';

const LearnersAndStudents = ({ learnersContentData = {}, teachersContentData = {} }) => {
    const { isAuthenticated } = useAuthStore();

    return (
        <>
            <section className="pt-8 lg:pt-10 overflow-hidden">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                    className="mb-10 text-center font-wwf text-3xl leading-snug font-normal sm:text-4xl md:mb-20 lg:mb-28 lg:text-6xl lg:leading-[1.3]"
                >
                    How Would You Like to Explore?
                </motion.h2>
                <div className="mx-auto max-w-7xl px-4">
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mb-8 block text-center font-wwf text-3xl text-[#4e4e4e] lg:hidden"
                    >
                        {learnersContentData?.title}
                    </motion.h2>
                    <div className="flex flex-wrap-reverse items-center justify-evenly gap-y-8 lg:-m-4 lg:flex-wrap">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="mb-10 lg:mb-0 lg:w-5/12 lg:px-6"
                        >
                            <div className="flex h-full w-full flex-col items-center lg:items-start lg:px-7">
                                <h2 className="mb-4 hidden text-lg font-bold text-[#4e4e4e] lg:block lg:text-[1.3rem]">
                                    {learnersContentData?.title}
                                </h2>

                                {/* <p className="mb-5 text-center text-xl font-medium lg:text-left lg:text-[1.3rem]">
                                    {getTextFromHtml(learnersContentData?.article_description)}
                                </p> */}
                                <div className="mb-5 text-center text-xl font-medium lg:text-left lg:text-[1.3rem] [&_p]:mb-4">
                                    {parse(learnersContentData?.article_description || '')}
                                </div>

                                {!isAuthenticated && (
                                    <Button variant="secondary" href="/login">
                                        Start Here!
                                    </Button>
                                )}
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7, delay: 0.4 }}
                            className="lg:w-6/12 lg:px-6"
                        >
                            <div className="h-full w-full overflow-hidden">
                                <img
                                    src={learnersContentData?.img1}
                                    alt="Learners and Students"
                                    className="h-auto w-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
            <section className="pt-10 pb-16 lg:pt-16 lg:pb-28 overflow-x-hidden">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mb-8 block text-center font-wwf text-3xl text-[#4e4e4e] lg:hidden"
                >
                    {teachersContentData?.title}
                </motion.h2>
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex flex-wrap items-center justify-evenly gap-y-8 lg:-m-4">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="lg:w-6/12 lg:px-6"
                        >
                            <div className="h-full w-full overflow-hidden">
                                <img
                                    src={teachersContentData?.img1}
                                    alt="Learners and Students"
                                    className="h-auto w-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.7, delay: 0.4 }}
                            className="lg:mb-0 lg:w-5/12 lg:px-6"
                        >
                            <div className="flex h-full w-full flex-col items-center lg:items-start lg:px-4">
                                <h2 className="mb-4 hidden text-lg font-bold text-[#4e4e4e] lg:block lg:text-[1.3rem]">
                                    {teachersContentData?.title}
                                </h2>
                                <div className="mb-5 text-center text-xl font-medium lg:text-left lg:text-[1.3rem] [&_p]:mb-4">
                                    {parse(teachersContentData?.article_description || '')}
                                </div>

                                {!isAuthenticated && (
                                    <Button variant="secondary" href="/teacher">
                                        Start Here!
                                    </Button>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default LearnersAndStudents;
