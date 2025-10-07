import { Tabs } from 'antd'
import CommonTestTab from './CommonTestTab'
import * as newTechInFC from './VNUbyTopics/newTechInFC'
import * as modernOlimpicAndEduc from './VNUbyTopics/modernOlimpicAndEduc'
import * as TheorAndMethodOfSport from './VNUbyTopics/TheorAndMethodOfSport'
import * as TheorAndMethodInVNZ from './VNUbyTopics/TheorAndMethodInVNZ'
import * as TheorAndMethodInSNZ from './VNUbyTopics/TheorAndMethodInSNZ'
import * as MethodologyAndOrgOfSciencInFC from './VNUbyTopics/MethodologyAndOrgOfSciencInFC'
import * as PhysicalRecreation from './VNUbyTopics/PhysicalRecreation'
import * as AdaptivePhysicalEducation from './VNUbyTopics/AdaptivePhysicalEducation'
import * as BiomechanicOfSport from './VNUbyTopics/BiomechanicOfSport'
import './App.css'

function App() {
  return (
    <div className='container-fluid' >
      <Tabs
        tabPosition="top"
        animated
        type="line"
        size={"small"}
        destroyInactiveTabPane={true}
        moreIcon={null}
      >
        <Tabs.TabPane tab={newTechInFC.title} key="1">
          <CommonTestTab tests={newTechInFC.tests} />
        </Tabs.TabPane>
        <Tabs.TabPane tab={modernOlimpicAndEduc.title} key="2">
          <CommonTestTab tests={modernOlimpicAndEduc.tests} />
        </Tabs.TabPane>
        <Tabs.TabPane tab={TheorAndMethodOfSport.title} key="3">
          <CommonTestTab tests={TheorAndMethodOfSport.tests} />
        </Tabs.TabPane>
        <Tabs.TabPane tab={TheorAndMethodInVNZ.title} key="4">
          <CommonTestTab tests={TheorAndMethodInVNZ.tests} />
        </Tabs.TabPane>
        <Tabs.TabPane tab={TheorAndMethodInSNZ.title} key="5">
          <CommonTestTab tests={TheorAndMethodInSNZ.tests} />
        </Tabs.TabPane>
        <Tabs.TabPane tab={MethodologyAndOrgOfSciencInFC.title} key="6">
          <CommonTestTab tests={MethodologyAndOrgOfSciencInFC.tests} />
        </Tabs.TabPane>
        <Tabs.TabPane tab={PhysicalRecreation.title} key="7">
          <CommonTestTab tests={PhysicalRecreation.tests} />
        </Tabs.TabPane>
        <Tabs.TabPane tab={AdaptivePhysicalEducation.title} key="8">
          <CommonTestTab tests={AdaptivePhysicalEducation.tests} />
        </Tabs.TabPane>
        <Tabs.TabPane tab={BiomechanicOfSport.title} key="9">
          <CommonTestTab tests={BiomechanicOfSport.tests} />
        </Tabs.TabPane>
      </Tabs>
    </div>
  )
}

export default App
