//src/layouts/WrapperIndex.jsx
import About from './About.jsx';
import Members from './Members';

export default function WrapperIndex({ about, members }) {
    return (
        <div className='border-2 border-black'>
            <div>
                <Members data={members} />
                <About data={about} />
            </div>
        </div>
    );
}
